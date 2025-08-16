import os
import numpy as np
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint, ReduceLROnPlateau
from tensorflow.keras.applications import MobileNetV2
from sklearn.utils.class_weight import compute_class_weight
from PIL import Image
import matplotlib.pyplot as plt


dataset_path = "datasets/"

def check_images(directory):
    for root, _, files in os.walk(directory):
        for file in files:
            file_path = os.path.join(root, file)
            try:
                img = Image.open(file_path)
                img.verify()
            except (IOError, SyntaxError):
                print(f"Corrupted image found and removed: {file_path}")
                os.remove(file_path)

check_images(dataset_path)


datagen = ImageDataGenerator(
    rescale=1.0 / 255,
    rotation_range=45,
    width_shift_range=0.3,
    height_shift_range=0.3,
    shear_range=0.2,
    zoom_range=0.3,
    horizontal_flip=True,
    vertical_flip=True,
    validation_split=0.2
)

train_generator = datagen.flow_from_directory(
    dataset_path,
    target_size=(224, 224),
    batch_size=32,
    class_mode="categorical",
    subset="training"
)

val_generator = datagen.flow_from_directory(
    dataset_path,
    target_size=(224, 224),
    batch_size=32,
    class_mode="categorical",
    subset="validation"
)

class_labels = list(train_generator.class_indices.keys())
print("Detected Class Labels:", class_labels)


class_counts = train_generator.classes
class_weights = compute_class_weight(
    class_weight="balanced",
    classes=np.unique(class_counts),
    y=class_counts
)
class_weights = dict(enumerate(class_weights))

base_model = MobileNetV2(input_shape=(224, 224, 3), include_top=False, weights="imagenet")
base_model.trainable = False  

model = keras.Sequential([
    base_model,
    keras.layers.GlobalAveragePooling2D(),
    keras.layers.Dense(256, activation="relu"),
    keras.layers.Dropout(0.5),
    keras.layers.Dense(len(class_labels), activation="softmax")
])


model.compile(optimizer="adam", loss="categorical_crossentropy", metrics=["accuracy"])


callbacks = [
    EarlyStopping(monitor="val_loss", patience=5, restore_best_weights=True),
    ModelCheckpoint("best_model.h5", save_best_only=True, monitor="val_accuracy", mode="max"),
    ReduceLROnPlateau(monitor="val_loss", factor=0.5, patience=3, min_lr=1e-5)
]


history = model.fit(
    train_generator,
    validation_data=val_generator,
    epochs=30,
    class_weight=class_weights,
    callbacks=callbacks
)


base_model.trainable = True
model.compile(optimizer=keras.optimizers.Adam(learning_rate=1e-4), loss="categorical_crossentropy", metrics=["accuracy"])


history_fine_tune = model.fit(
    train_generator,
    validation_data=val_generator,
    epochs=20,
    class_weight=class_weights,
    callbacks=callbacks
)


model.save("waste_classifier_v2.h5")
with open("labels.txt", "w") as f:
    for label in class_labels:
        f.write(f"{label}\n")


plt.figure(figsize=(8, 6))
plt.plot(history.history["accuracy"], label="Training Accuracy")
plt.plot(history.history["val_accuracy"], label="Validation Accuracy")
plt.plot(history_fine_tune.history["accuracy"], label="Fine-Tuning Accuracy", linestyle="dashed")
plt.xlabel("Epochs")
plt.ylabel("Accuracy")
plt.legend()
plt.grid(True)
plt.show()  






# import os
# import numpy as np
# import tensorflow as tf
# from tensorflow import keras
# from tensorflow.keras.preprocessing.image import ImageDataGenerator
# from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint, ReduceLROnPlateau
# from tensorflow.keras.applications import MobileNetV2
# from sklearn.utils.class_weight import compute_class_weight
# from PIL import Image
# import matplotlib.pyplot as plt

# # ✅ Dataset Path
# dataset_path = "datasets/"

# # ✅ Function to Check and Remove Corrupted Images
# def check_images(directory):
#     for root, _, files in os.walk(directory):
#         for file in files:
#             file_path = os.path.join(root, file)
#             try:
#                 img = Image.open(file_path)
#                 img.verify()
#             except (IOError, SyntaxError):
#                 print(f"Corrupted image found and removed: {file_path}")
#                 os.remove(file_path)

# check_images(dataset_path)

# # ✅ Data Augmentation
# datagen = ImageDataGenerator(
#     rescale=1.0 / 255,
#     rotation_range=45,
#     width_shift_range=0.3,
#     height_shift_range=0.3,
#     shear_range=0.2,
#     zoom_range=0.3,
#     horizontal_flip=True,
#     vertical_flip=True,
#     validation_split=0.2
# )

# # ✅ Train & Validation Generators for Category
# category_generator = datagen.flow_from_directory(
#     dataset_path,
#     target_size=(224, 224),
#     batch_size=32,
#     class_mode="categorical",
#     subset="training"
# )

# val_category_generator = datagen.flow_from_directory(
#     dataset_path,
#     target_size=(224, 224),
#     batch_size=32,
#     class_mode="categorical",
#     subset="validation"
# )

# # ✅ Get Category Labels
# category_labels = list(category_generator.class_indices.keys())

# # ✅ Waste Type Generators (Per Category)
# waste_type_generators = {}
# waste_type_labels = {}

# for category in category_labels:
#     category_path = os.path.join(dataset_path, category)
    
#     if not os.path.isdir(category_path):
#         continue

#     type_generator = datagen.flow_from_directory(
#         category_path,
#         target_size=(224, 224),
#         batch_size=32,
#         class_mode="categorical",
#         subset="training"
#     )
    
#     val_type_generator = datagen.flow_from_directory(
#         category_path,
#         target_size=(224, 224),
#         batch_size=32,
#         class_mode="categorical",
#         subset="validation"
#     )

#     waste_type_generators[category] = {
#         "train": type_generator,
#         "val": val_type_generator
#     }

#     waste_type_labels[category] = list(type_generator.class_indices.keys())

# print("Waste Categories:", category_labels)
# print("Waste Types per Category:", waste_type_labels)

# # ✅ Compute Class Weights (For Imbalanced Datasets)
# category_counts = category_generator.classes
# category_weights = compute_class_weight(
#     class_weight="balanced",
#     classes=np.unique(category_counts),
#     y=category_counts
# )
# category_weights = dict(enumerate(category_weights))

# # ✅ Custom Generator to Match Multi-Output Format
# class MultiOutputGenerator(tf.keras.utils.Sequence):
#     def __init__(self, category_generator, waste_type_generators):
#         self.category_generator = category_generator
#         self.waste_type_generators = waste_type_generators
#         self.category_labels = list(category_generator.class_indices.keys())

#     def __len__(self):
#         return len(self.category_generator)

#     def __getitem__(self, index):
#         images, category_labels = self.category_generator[index]
#         batch_size = len(category_labels)

#         # Initialize dictionary for waste type labels
#         waste_type_labels = {
#             cat: np.zeros((batch_size, len(self.waste_type_generators[cat]["train"].class_indices))) 
#             for cat in self.category_labels
#         }

#         for i, cat_index in enumerate(np.argmax(category_labels, axis=1)):
#             category_name = self.category_labels[cat_index]

#             # Get corresponding waste type labels
#             if category_name in self.waste_type_generators:
#                 type_gen = self.waste_type_generators[category_name]["train"]
#                 type_images, type_labels = next(type_gen)  # Get batch safely
#                 waste_type_labels[category_name][i] = type_labels[i]  

#         # Format outputs: category + all waste types
#         return images, [category_labels] + list(waste_type_labels.values())

# # ✅ Instantiate Custom Generator
# train_generator = MultiOutputGenerator(category_generator, waste_type_generators)
# val_generator = MultiOutputGenerator(val_category_generator, waste_type_generators)

# # ✅ Use Pretrained MobileNetV2 (Transfer Learning)
# base_model = MobileNetV2(input_shape=(224, 224, 3), include_top=False, weights="imagenet")
# base_model.trainable = False  # Freeze Pretrained Model Initially

# # ✅ Model Definition with Two Outputs (Category & Type)
# x = keras.layers.GlobalAveragePooling2D()(base_model.output)
# x = keras.layers.Dense(256, activation="relu")(x)
# x = keras.layers.Dropout(0.5)(x)

# # Waste Category Output
# category_output = keras.layers.Dense(len(category_labels), activation="softmax", name="category_output")(x)

# # Waste Type Output
# type_outputs = {}
# for category in category_labels:
#     type_outputs[category] = keras.layers.Dense(len(waste_type_labels[category]), activation="softmax", name=f"type_output_{category}")(x)

# # ✅ Compile Model
# model = keras.Model(
#     inputs=base_model.input,
#     outputs=[category_output] + list(type_outputs.values())
# )

# model.compile(
#     optimizer="adam",
#     loss=["categorical_crossentropy"] * (1 + len(type_outputs)),
#     metrics=["accuracy"]
# )

# # ✅ Callbacks
# callbacks = [
#     EarlyStopping(monitor="val_loss", patience=5, restore_best_weights=True),
#     ModelCheckpoint("best_model.h5", save_best_only=True, monitor="val_accuracy", mode="max"),
#     ReduceLROnPlateau(monitor="val_loss", factor=0.5, patience=3, min_lr=1e-5)
# ]

# # ✅ Train Model (Initial Training with Frozen Layers)
# history = model.fit(
#     train_generator,
#     validation_data=val_generator,
#     epochs=30,
#     class_weight=category_weights,
#     callbacks=callbacks
# )

# # ✅ Fine-Tuning: Unfreeze Some Layers in MobileNetV2
# base_model.trainable = True
# model.compile(optimizer=keras.optimizers.Adam(learning_rate=1e-4), loss="categorical_crossentropy", metrics=["accuracy"])

# # ✅ Continue Training with Fine-Tuning
# history_fine_tune = model.fit(
#     train_generator,
#     validation_data=val_generator,
#     epochs=20,
#     class_weight=category_weights,
#     callbacks=callbacks
# )

# # ✅ Save Model & Labels
# model.save("waste_classifier_v2.h5")
# with open("labels_category.txt", "w") as f:
#     for label in category_labels:
#         f.write(f"{label}\n")

# for category in category_labels:
#     with open(f"labels_{category}.txt", "w") as f:
#         for label in waste_type_labels[category]:
#             f.write(f"{label}\n")

# # ✅ Plot Accuracy
# plt.figure(figsize=(8, 6))
# plt.plot(history.history["accuracy"], label="Training Accuracy")
# plt.plot(history.history["val_accuracy"], label="Validation Accuracy")
# plt.plot(history_fine_tune.history["accuracy"], label="Fine-Tuning Accuracy", linestyle="dashed")
# plt.xlabel("Epochs")
# plt.ylabel("Accuracy")
# plt.legend()
# plt.grid(True)
# plt.show()
