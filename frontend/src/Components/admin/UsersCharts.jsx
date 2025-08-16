import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { Bar, Line, Pie, Doughnut, PolarArea } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  RadialLinearScale,
} from "chart.js";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// Register all required components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  RadialLinearScale
);

const UserCharts = () => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [selectedChart, setSelectedChart] = useState(null);
  const [timeRange, setTimeRange] = useState("30"); // Default to 30 days
  const [activeTab, setActiveTab] = useState("overview");
  const [showExplanation, setShowExplanation] = useState(true);
  const [error, setError] = useState(null);

  // Refs for charts
  const barChartRef = useRef(null);
  const lineChartRef = useRef(null);
  const pieChartRef = useRef(null);
  const doughnutChartRef = useRef(null);
  const polarAreaChartRef = useRef(null);

  useEffect(() => {
    fetchData();
  }, [timeRange]);

  const fetchData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Fetch users with time range parameter
      const usersResponse = await axios.get(`http://localhost:4000/api/auth/users?timeRange=${timeRange}`);
      setUsers(usersResponse.data);

      // Fetch stats with time range parameter
      const statsResponse = await axios.get(`http://localhost:4000/api/auth/stats?timeRange=${timeRange}`);
      setStats(statsResponse.data);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Failed to load data. Please try again later.");
      setIsLoading(false);
    }
  };

  // Refresh data function
  const refreshData = () => {
    fetchData();
  };

  // Check if chart has data
  const hasData = (chartData) => {
    if (!chartData) return false;
    if (chartData.datasets && chartData.datasets.length > 0) {
      return chartData.datasets.some(dataset => 
        dataset.data && dataset.data.some(value => value > 0)
      );
    }
    return false;
  };

  // Chart 1: Bar Chart - Active Users vs New Signups
  const barChartData = {
    labels: ["Active Users", "New Signups (Last " + timeRange + " Days)"],
    datasets: [
      {
        label: "Count",
        data: [stats.activeUsersCount || 0, stats.newSignupsCount || 0],
        backgroundColor: ["rgba(75, 192, 192, 0.6)", "rgba(153, 102, 255, 0.6)"],
        borderColor: ["rgba(75, 192, 192, 1)", "rgba(153, 102, 255, 1)"],
        borderWidth: 1,
      },
    ],
  };

  const barChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "User Activity Overview",
        font: {
          size: 16,
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.dataset.label}: ${context.raw} users`;
          },
        },
      },
    },
    animation: {
      duration: 1000,
    },
  };

  const barChartExplanation = `This chart shows the number of active users and new signups in the last ${timeRange} days. 
    There are currently ${stats.activeUsersCount || 0} active users and ${stats.newSignupsCount || 0} new signups.`;

  // Chart 2: Line Chart - User Signups Over Time
  const signupsOverTime = users.reduce((acc, user) => {
    const date = new Date(user.createdAt).toLocaleDateString();
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {});

  // Sort dates chronologically
  const sortedDates = Object.keys(signupsOverTime).sort((a, b) => new Date(a) - new Date(b));

  const lineChartData = {
    labels: sortedDates,
    datasets: [
      {
        label: "Signups Over Time",
        data: sortedDates.map(date => signupsOverTime[date]),
        borderColor: "rgba(255, 99, 132, 1)",
        backgroundColor: "rgba(255, 99, 132, 0.2)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: "User Registration Trend",
        font: {
          size: 16,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Number of Signups",
        },
      },
      x: {
        title: {
          display: true,
          text: "Date",
        },
      },
    },
    animation: {
      duration: 1000,
    },
  };

  const lineChartExplanation = users.length
    ? `This chart displays the trend of user signups over time. 
       The highest number of signups was recorded on "${sortedDates.reduce((a, b) =>
         signupsOverTime[a] > signupsOverTime[b] ? a : b
       )}" with ${Math.max(...Object.values(signupsOverTime))} signups.`
    : "No data available for this chart.";

  // Chart 3: Pie Chart - Gender Distribution
  const genderCounts = users.reduce((acc, user) => {
    acc[user.gender || "Not Specified"] = (acc[user.gender || "Not Specified"] || 0) + 1;
    return acc;
  }, {});

  const pieChartData = {
    labels: Object.keys(genderCounts),
    datasets: [
      {
        label: "Gender Distribution",
        data: Object.values(genderCounts),
        backgroundColor: [
          "rgba(255, 99, 132, 0.6)",
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const pieChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "right",
      },
      title: {
        display: true,
        text: "Gender Distribution",
        font: {
          size: 16,
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const percent = Math.round((context.raw / users.length) * 100);
            return `${context.label}: ${context.raw} (${percent}%)`;
          },
        },
      },
    },
    animation: {
      duration: 1000,
    },
  };

  const pieChartExplanation = users.length
    ? `This chart shows the proportion of users by gender. 
       The majority of users are "${Object.keys(genderCounts).reduce((a, b) =>
         genderCounts[a] > genderCounts[b] ? a : b
       )}" with ${Math.max(...Object.values(genderCounts))} users (${Math.round(
         (Math.max(...Object.values(genderCounts)) / users.length) * 100
       )}%).`
    : "No data available for this chart.";

  // Chart 4: Doughnut Chart - User Status (Active/Inactive)
  const statusCounts = users.reduce((acc, user) => {
    acc[user.is_active ? "Active" : "Inactive"] = (acc[user.is_active ? "Active" : "Inactive"] || 0) + 1;
    return acc;
  }, {});

  const doughnutChartData = {
    labels: Object.keys(statusCounts),
    datasets: [
      {
        label: "User Status",
        data: Object.values(statusCounts),
        backgroundColor: ["rgba(141, 187, 187, 0.6)", "rgba(255, 99, 132, 0.6)"],
        borderColor: ["rgba(75, 192, 192, 1)", "rgba(255, 99, 132, 1)"],
        borderWidth: 1,
      },
    ],
  };

  const doughnutChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "right",
      },
      title: {
        display: true,
        text: "User Status Distribution",
        font: {
          size: 16,
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const percent = Math.round((context.raw / users.length) * 100);
            return `${context.label}: ${context.raw} (${percent}%)`;
          },
        },
      },
    },
    animation: {
      duration: 1000,
    },
  };

  const doughnutChartExplanation = users.length
    ? `This chart categorizes users based on their status (Active/Inactive). 
       There are ${statusCounts["Active"] || 0} active users (${Math.round(
         ((statusCounts["Active"] || 0) / users.length) * 100
       )}%) and ${statusCounts["Inactive"] || 0} inactive users (${Math.round(
         ((statusCounts["Inactive"] || 0) / users.length) * 100
       )}%).`
    : "No data available for this chart.";

  // Chart 5: Polar Area Chart - Users by Location
  const locationCounts = users.reduce((acc, user) => {
    acc[user.location || "Unknown"] = (acc[user.location || "Unknown"] || 0) + 1;
    return acc;
  }, {});

  // Get top 5 locations by count
  const topLocations = Object.entries(locationCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const polarAreaChartData = {
    labels: topLocations.map(([location]) => location),
    datasets: [
      {
        label: "Users by Location",
        data: topLocations.map(([, count]) => count),
        backgroundColor: [
          "rgba(255, 99, 132, 0.6)",
          "rgba(54, 162, 235, 0.6)",
          "rgba(255, 206, 86, 0.6)",
          "rgba(75, 192, 192, 0.6)",
          "rgba(153, 102, 255, 0.6)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const polarAreaChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "right",
      },
      title: {
        display: true,
        text: "Top 5 User Locations",
        font: {
          size: 16,
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const percent = Math.round((context.raw / users.length) * 100);
            return `${context.label}: ${context.raw} (${percent}%)`;
          },
        },
      },
    },
    animation: {
      duration: 1000,
    },
  };

  const polarAreaChartExplanation = users.length
    ? `This chart visualizes the top 5 locations with the most users. 
       The location with the highest number of users is "${topLocations[0]?.[0]}" with ${
         topLocations[0]?.[1]
       } users (${Math.round((topLocations[0]?.[1] / users.length) * 100)}% of all users).`
    : "No data available for this chart.";

  // Function to download a single chart as PDF
  const downloadChartAsPDF = async (chartRef, fileName, explanation) => {
    if (!chartRef.current) return;
    
    try {
      const canvas = chartRef.current.canvas;
      const imgData = await html2canvas(canvas).then((canvas) => canvas.toDataURL("image/png"));
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      // Set margins
      const marginLeft = 15;
      const marginRight = 15;
      const pageWidth = pdf.internal.pageSize.getWidth() - marginLeft - marginRight;

      // Add university logo (you would need to have this image available)
      // pdf.addImage(logoData, 'PNG', marginLeft, 10, 30, 30);

      // Add header section
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 0, 0); // Black
      pdf.text("TECHNOLOGICAL UNIVERSITY OF THE PHILIPPINES - TAGUIG", 
               marginLeft + 40, 20, { align: 'left' });
      
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      pdf.text("BACHELOR OF SCIENCE IN INFORMATION TECHNOLOGY", 
               marginLeft + 40, 26, { align: 'left' });
      
      pdf.setFontSize(10);
      pdf.text("Km. 14 East Service Road, Western Bicutan, Taguig City 1630, Metro Manila, Philippines", 
               marginLeft + 40, 32, { align: 'left' });

      // Add report title
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      pdf.text("USER MANAGEMENT SYSTEM REPORT", 
               marginLeft + (pageWidth / 2), 45, { align: 'center' });

      // Add report metadata
      pdf.setFontSize(10);
      pdf.setFont('helvetica', 'normal');
      pdf.text(`Generated on: ${new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })}`, marginLeft, 55);

      // Add chart image with proper scaling
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", marginLeft, 65, imgWidth, imgHeight);

      // Add analysis section
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'bold');
      pdf.text("ANALYSIS", marginLeft, 65 + imgHeight + 15);
      
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      const splitText = pdf.splitTextToSize(explanation, pageWidth);
      pdf.text(splitText, marginLeft, 65 + imgHeight + 20);

      // Add footer
      pdf.setFontSize(8);
      pdf.setTextColor(100, 100, 100); // Gray
      pdf.text("CONFIDENTIAL - For internal use only", 
               marginLeft, pdf.internal.pageSize.getHeight() - 10);
      
      pdf.text(`Page 1 of 1`, 
               pdf.internal.pageSize.getWidth() - marginRight - 20, 
               pdf.internal.pageSize.getHeight() - 10, 
               { align: 'right' });

      pdf.save(`${fileName}_${new Date().toISOString().slice(0, 10)}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    }
  };

  // Function to generate overall PDF report
  const generateOverallPDF = async () => {
    try {
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      // Set margins
      const marginLeft = 15;
      const marginRight = 15;
      const pageWidth = pdf.internal.pageSize.getWidth() - marginLeft - marginRight;

      // Add cover page
      pdf.setFontSize(16);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 0, 0);
      pdf.text("TECHNOLOGICAL UNIVERSITY OF THE PHILIPPINES - TAGUIG", 
               marginLeft + (pageWidth / 2), 50, { align: 'center' });
      
      pdf.setFontSize(14);
      pdf.text("BACHELOR OF SCIENCE IN INFORMATION TECHNOLOGY", 
               marginLeft + (pageWidth / 2), 60, { align: 'center' });
      
      pdf.setFontSize(20);
      pdf.setTextColor(0, 51, 102); // Dark blue
      pdf.text("USER MANAGEMENT SYSTEM", 
               marginLeft + (pageWidth / 2), 90, { align: 'center' });
      pdf.text("COMPREHENSIVE REPORT", 
               marginLeft + (pageWidth / 2), 100, { align: 'center' });
      
      pdf.setFontSize(12);
      pdf.setTextColor(0, 0, 0);
      pdf.text(`Prepared on: ${new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })}`, marginLeft + (pageWidth / 2), 120, { align: 'center' });
      
      pdf.setFontSize(10);
      pdf.text(`Time Period: Last ${timeRange} days`, 
               marginLeft + (pageWidth / 2), 130, { align: 'center' });
      
      // Add confidential watermark
      pdf.setFontSize(40);
      pdf.setTextColor(200, 200, 200); // Light gray
      pdf.text("CONFIDENTIAL", 
               marginLeft + (pageWidth / 2), 
               pdf.internal.pageSize.getHeight() / 2, 
               { angle: 45, align: 'center' });

      // Define all charts with their refs and details
      const allCharts = [
        {
          ref: barChartRef,
          data: barChartData,
          title: "USER ACTIVITY OVERVIEW",
          explanation: barChartExplanation,
          hasData: hasData(barChartData)
        },
        {
          ref: lineChartRef,
          data: lineChartData,
          title: "REGISTRATION TRENDS",
          explanation: lineChartExplanation,
          hasData: hasData(lineChartData)
        },
        {
          ref: pieChartRef,
          data: pieChartData,
          title: "DEMOGRAPHIC ANALYSIS",
          explanation: pieChartExplanation,
          hasData: hasData(pieChartData)
        },
        {
          ref: doughnutChartRef,
          data: doughnutChartData,
          title: "STATUS DISTRIBUTION",
          explanation: doughnutChartExplanation,
          hasData: hasData(doughnutChartData)
        },
        {
          ref: polarAreaChartRef,
          data: polarAreaChartData,
          title: "LOCATION DISTRIBUTION",
          explanation: polarAreaChartExplanation,
          hasData: hasData(polarAreaChartData)
        },
      ];

      // Filter out charts with no data
      const charts = allCharts.filter(chart => chart.hasData);

      // Add table of contents (only for charts with data)
      pdf.addPage();
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.setTextColor(0, 0, 0);
      pdf.text("TABLE OF CONTENTS", marginLeft, 30);
      
      pdf.setFontSize(12);
      pdf.setFont('helvetica', 'normal');
      pdf.text("1. Executive Summary", marginLeft, 45);
      
      // Add TOC items for each chart
      charts.forEach((chart, index) => {
        pdf.text(`${index + 2}. ${chart.title}`, marginLeft, 55 + (index * 10));
      });

      // Add executive summary
      pdf.addPage();
      pdf.setFontSize(14);
      pdf.setFont('helvetica', 'bold');
      pdf.text("1. EXECUTIVE SUMMARY", marginLeft, 30);
      
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'normal');
      const summaryText = [
        `This report provides a comprehensive analysis of user data for the User Management System. `,
        `The data covers a period of ${timeRange} days, from ${new Date(Date.now() - timeRange * 24 * 60 * 60 * 1000).toLocaleDateString()} to ${new Date().toLocaleDateString()}.`,
        ``,
        `Key Findings:`,
        `- Total Users: ${users.length}`,
        `- Active Users: ${stats.activeUsersCount || 0} (${users.length > 0 ? Math.round((stats.activeUsersCount / users.length) * 100) : 0}%)`,
        `- New Signups: ${stats.newSignupsCount || 0}`,
      ];

      // Add gender info if available
      if (hasData(pieChartData)) {
        const topGender = Object.keys(genderCounts).reduce((a, b) => genderCounts[a] > genderCounts[b] ? a : b);
        summaryText.push(`- Most Common Gender: ${topGender} (${genderCounts[topGender]} users)`);
      }

      // Add location info if available
      if (hasData(polarAreaChartData) && topLocations.length > 0) {
        summaryText.push(`- Top Location: ${topLocations[0]?.[0]} (${topLocations[0]?.[1]} users)`);
      }
      
      let yPos = 40;
      summaryText.forEach(text => {
        const splitText = pdf.splitTextToSize(text, pageWidth);
        pdf.text(splitText, marginLeft, yPos);
        yPos += splitText.length * 6 + 2;
      });

      // Add each chart to a new page (only those with data)
      for (let i = 0; i < charts.length; i++) {
        const chart = charts[i];
        
        // Add a new page for each chart
        pdf.addPage();
        
        // Add page header
        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'bold');
        pdf.text(`${i + 2}. ${chart.title}`, marginLeft, 30);
        
        // Add generation date
        pdf.setFontSize(10);
        pdf.setFont('helvetica', 'normal');
        pdf.text(`Generated on: ${new Date().toLocaleDateString()}`, 
                 marginLeft, 36);
        
        try {
          // Capture the chart canvas and convert to image data
          const canvas = chart.ref.current.canvas;
          const imgData = await html2canvas(canvas).then(canvas => canvas.toDataURL("image/png"));
          
          // Add the chart image with proper scaling
          const imgWidth = pageWidth;
          const imgHeight = (canvas.height * imgWidth) / canvas.width;
          pdf.addImage(imgData, "PNG", marginLeft, 45, imgWidth, imgHeight);
          
          // Add the chart explanation
          pdf.setFontSize(12);
          pdf.setFont('helvetica', 'bold');
          pdf.text("ANALYSIS", marginLeft, 45 + imgHeight + 10);
          
          pdf.setFontSize(11);
          pdf.setFont('helvetica', 'normal');
          const splitText = pdf.splitTextToSize(chart.explanation, pageWidth);
          pdf.text(splitText, marginLeft, 45 + imgHeight + 15);
        } catch (err) {
          console.error(`Error processing chart ${chart.title}:`, err);
          pdf.text(`Error generating chart: ${chart.title}`, marginLeft, 50);
        }
        
        // Add page footer
        pdf.setFontSize(8);
        pdf.setTextColor(100, 100, 100); // Gray
        pdf.text(`Page ${i + 3} of ${charts.length + 2}`, 
                 pdf.internal.pageSize.getWidth() - marginRight - 10, 
                 pdf.internal.pageSize.getHeight() - 10, 
                 { align: 'right' });
      }

      // Add page number to first page
      pdf.setPage(1);
      pdf.setFontSize(8);
      pdf.text(`Page 1 of ${charts.length + 2}`, 
               pdf.internal.pageSize.getWidth() - marginRight - 10, 
               pdf.internal.pageSize.getHeight() - 10, 
               { align: 'right' });

      // Save the PDF
      pdf.save(`User_Management_Report_${new Date().toISOString().slice(0, 10)}.pdf`);
      
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    }
  };

  const openChartDetail = (chartType) => {
    setSelectedChart(chartType);
  };

  const closeChartDetail = () => {
    setSelectedChart(null);
  };

  // Styles for the UI components
  const dashboardContainerStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  };

  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    padding: "10px 0",
    borderBottom: "2px solid #eaeaea",
  };

  const tabsContainerStyle = {
    display: "flex",
    borderBottom: "1px solid #eaeaea",
    marginBottom: "20px",
  };

  const tabStyle = (isActive) => ({
    padding: "10px 20px",
    cursor: "pointer",
    backgroundColor: isActive ? "#4a90e2" : "transparent",
    color: isActive ? "white" : "#333",
    border: "none",
    borderRadius: "4px 4px 0 0",
    fontWeight: isActive ? "bold" : "normal",
    transition: "all 0.3s ease",
  });

  const controlsStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    padding: "10px",
    backgroundColor: "#f8f9fa",
    borderRadius: "4px",
    border: "1px solid #eaeaea",
  };

  const selectStyle = {
    padding: "8px 12px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    backgroundColor: "white",
    cursor: "pointer",
  };

  const buttonStyle = {
    padding: "8px 16px",
    backgroundColor: "#4a90e2",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "background-color 0.3s ease",
    marginLeft: "10px",
  };

  const refreshButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#5cb85c",
  };

  const cardStyle = {
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    padding: "20px",
    marginBottom: "20px",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
  };

  const cardHeaderStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
  };

  const cardTitleStyle = {
    margin: "0",
    color: "#333",
    fontSize: "18px",
    fontWeight: "bold",
  };

  const cardActionStyle = {
    display: "flex",
    justifyContent: "flex-end",
    marginTop: "15px",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))",
    gap: "20px",
  };

  const loadingStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "200px",
    fontSize: "18px",
    color: "#666",
  };

  const toggleButtonStyle = {
    backgroundColor: "transparent",
    border: "none",
    cursor: "pointer",
    color: "#4a90e2",
    fontSize: "14px",
    textDecoration: "underline",
  };

  const modalOverlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  };

  const modalContentStyle = {
    backgroundColor: "white",
    borderRadius: "8px",
    width: "80%",
    maxWidth: "900px",
    maxHeight: "90vh",
    overflow: "auto",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
  };

  const modalHeaderStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 20px",
    borderBottom: "1px solid #eaeaea",
  };

  const closeButtonStyle = {
    backgroundColor: "transparent",
    border: "none",
    fontSize: "24px",
    cursor: "pointer",
    color: "#666",
  };

  // Render the component
  return (
    <div style={dashboardContainerStyle}>
      {/* Header */}
      <div style={headerStyle}>
        <h1>User Management Dashboard</h1>
        <div>
          <button onClick={generateOverallPDF} style={buttonStyle}>
            Download Full Report
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={tabsContainerStyle}>
        <button
          style={tabStyle(activeTab === "overview")}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>
        <button
          style={tabStyle(activeTab === "demographics")}
          onClick={() => setActiveTab("demographics")}
        >
          Demographics
        </button>
        <button
          style={tabStyle(activeTab === "activity")}
          onClick={() => setActiveTab("activity")}
        >
          Activity
        </button>
      </div>

      {/* Controls */}
      <div style={controlsStyle}>
        <div>
          <label htmlFor="timeRange" style={{ marginRight: "10px" }}>
            Time Range:
          </label>
          <select
            id="timeRange"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            style={selectStyle}
          >
            <option value="7">Last 7 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
            <option value="365">Last Year</option>
          </select>
        </div>
        <div>
          <button onClick={() => setShowExplanation(!showExplanation)} style={toggleButtonStyle}>
            {showExplanation ? "Hide Explanations" : "Show Explanations"}
          </button>
          <button onClick={refreshData} style={refreshButtonStyle}>
            Refresh Data
          </button>
        </div>
      </div>

      {error && (
        <div style={{ color: "red", padding: "10px", marginBottom: "20px", backgroundColor: "#ffeeee", borderRadius: "4px" }}>
          {error}
        </div>
      )}

      {isLoading ? (
        <div style={loadingStyle}>Loading data...</div>
      ) : (
        <>
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div>
              <div style={{ marginBottom: "30px" }}>
                <h2>User Overview</h2>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px" }}>
                  <div style={{ ...cardStyle, flex: 1, margin: "0 10px", textAlign: "center" }}>
                    <h3>Total Users</h3>
                    <p style={{ fontSize: "32px", fontWeight: "bold", color: "#4a90e2" }}>{users.length}</p>
                  </div>
                  <div style={{ ...cardStyle, flex: 1, margin: "0 10px", textAlign: "center" }}>
                    <h3>Active Users</h3>
                    <p style={{ fontSize: "32px", fontWeight: "bold", color: "#5cb85c" }}>{stats.activeUsersCount || 0}</p>
                  </div>
                  <div style={{ ...cardStyle, flex: 1, margin: "0 10px", textAlign: "center" }}>
                    <h3>New Signups</h3>
                    <p style={{ fontSize: "32px", fontWeight: "bold", color: "#f0ad4e" }}>{stats.newSignupsCount || 0}</p>
                  </div>
                </div>
              </div>

              <div style={gridStyle}>
                {hasData(barChartData) && (
                  <div style={cardStyle} onClick={() => openChartDetail("bar")}>
                    <div style={cardHeaderStyle}>
                      <h2 style={cardTitleStyle}>Active Users vs New Signups</h2>
                    </div>
                    <Bar ref={barChartRef} data={barChartData} options={barChartOptions} />
                    {showExplanation && (
                      <div style={{ marginTop: "15px" }}>
                        <p><strong>Analysis:</strong> {barChartExplanation}</p>
                      </div>
                    )}
                    <div style={cardActionStyle}>
                      <button onClick={(e) => {
                        e.stopPropagation();
                        downloadChartAsPDF(barChartRef, "Bar_Chart", barChartExplanation);
                      }} style={buttonStyle}>
                        Download Chart
                      </button>
                    </div>
                  </div>
                )}

                {hasData(lineChartData) && (
                  <div style={cardStyle} onClick={() => openChartDetail("line")}>
                    <div style={cardHeaderStyle}>
                      <h2 style={cardTitleStyle}>User Signups Over Time</h2>
                    </div>
                    <Line ref={lineChartRef} data={lineChartData} options={lineChartOptions} />
                    {showExplanation && (
                      <div style={{ marginTop: "15px" }}>
                        <p><strong>Analysis:</strong> {lineChartExplanation}</p>
                      </div>
                    )}
                    <div style={cardActionStyle}>
                      <button onClick={(e) => {
                        e.stopPropagation();
                        downloadChartAsPDF(lineChartRef, "Line_Chart", lineChartExplanation);
                      }} style={buttonStyle}>
                        Download Chart
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Demographics Tab */}
          {activeTab === "demographics" && (
            <div>
              <h2>User Demographics</h2>
              <div style={gridStyle}>
                {hasData(pieChartData) && (
                  <div style={cardStyle} onClick={() => openChartDetail("pie")}>
                    <div style={cardHeaderStyle}>
                      <h2 style={cardTitleStyle}>Gender Distribution</h2>
                    </div>
                    <Pie ref={pieChartRef} data={pieChartData} options={pieChartOptions} />
                    {showExplanation && (
                      <div style={{ marginTop: "15px" }}>
                        <p><strong>Analysis:</strong> {pieChartExplanation}</p>
                      </div>
                    )}
                    <div style={cardActionStyle}>
                      <button onClick={(e) => {
                        e.stopPropagation();
                        downloadChartAsPDF(pieChartRef, "Pie_Chart", pieChartExplanation);
                      }} style={buttonStyle}>
                        Download Chart
                      </button>
                    </div>
                  </div>
                )}

                {hasData(polarAreaChartData) && (
                  <div style={cardStyle} onClick={() => openChartDetail("polar")}>
                    <div style={cardHeaderStyle}>
                      <h2 style={cardTitleStyle}>Users by Location</h2>
                    </div>
                    <PolarArea ref={polarAreaChartRef} data={polarAreaChartData} options={polarAreaChartOptions} />
                    {showExplanation && (
                      <div style={{ marginTop: "15px" }}>
                        <p><strong>Analysis:</strong> {polarAreaChartExplanation}</p>
                      </div>
                    )}
                    <div style={cardActionStyle}>
                      <button onClick={(e) => {
                        e.stopPropagation();
                        downloadChartAsPDF(polarAreaChartRef, "Polar_Area_Chart", polarAreaChartExplanation);
                      }} style={buttonStyle}>
                        Download Chart
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* User Demographics Data Table */}
              {topLocations.length > 0 && (
                <div style={{ marginTop: "30px" }}>
                  <h3>Top User Locations</h3>
                  <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "15px" }}>
                    <thead>
                      <tr>
                        <th style={{ padding: "12px", textAlign: "left", backgroundColor: "#f8f9fa", border: "1px solid #dee2e6" }}>
                          Location
                        </th>
                        <th style={{ padding: "12px", textAlign: "right", backgroundColor: "#f8f9fa", border: "1px solid #dee2e6" }}>
                          Number of Users
                        </th>
                        <th style={{ padding: "12px", textAlign: "right", backgroundColor: "#f8f9fa", border: "1px solid #dee2e6" }}>
                          Percentage
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {topLocations.map(([location, count]) => (
                        <tr key={location}>
                          <td style={{ padding: "12px", border: "1px solid #dee2e6" }}>{location}</td>
                          <td style={{ padding: "12px", textAlign: "right", border: "1px solid #dee2e6" }}>{count}</td>
                          <td style={{ padding: "12px", textAlign: "right", border: "1px solid #dee2e6" }}>
                            {users.length > 0 ? ((count / users.length) * 100).toFixed(1) : 0}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Activity Tab */}
          {activeTab === "activity" && (
            <div>
              <h2>User Activity</h2>
              <div style={gridStyle}>
                {hasData(doughnutChartData) && (
                  <div style={cardStyle} onClick={() => openChartDetail("doughnut")}>
                    <div style={cardHeaderStyle}>
                      <h2 style={cardTitleStyle}>User Status (Active/Inactive)</h2>
                    </div>
                    <Doughnut ref={doughnutChartRef} data={doughnutChartData} options={doughnutChartOptions} />
                    {showExplanation && (
                      <div style={{ marginTop: "15px" }}>
                        <p><strong>Analysis:</strong> {doughnutChartExplanation}</p>
                      </div>
                    )}
                    <div style={cardActionStyle}>
                      <button onClick={(e) => {
                        e.stopPropagation();
                        downloadChartAsPDF(doughnutChartRef, "Doughnut_Chart", doughnutChartExplanation);
                      }} style={buttonStyle}>
                        Download Chart
                      </button>
                    </div>
                  </div>
                )}

                {hasData(lineChartData) && (
                  <div style={cardStyle} onClick={() => openChartDetail("line")}>
                    <div style={cardHeaderStyle}>
                      <h2 style={cardTitleStyle}>User Registration Trend</h2>
                    </div>
                    <Line ref={lineChartRef} data={lineChartData} options={lineChartOptions} />
                    {showExplanation && (
                      <div style={{ marginTop: "15px" }}>
                        <p><strong>Analysis:</strong> {lineChartExplanation}</p>
                      </div>
                    )}
                    <div style={cardActionStyle}>
                      <button onClick={(e) => {
                        e.stopPropagation();
                        downloadChartAsPDF(lineChartRef, "Line_Chart", lineChartExplanation);
                      }} style={buttonStyle}>
                        Download Chart
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Recent User Activity Table */}
              {sortedDates.length > 0 && (
                <div style={{ marginTop: "30px" }}>
                  <h3>Recent User Registrations</h3>
                  <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "15px" }}>
                    <thead>
                      <tr>
                        <th style={{ padding: "12px", textAlign: "left", backgroundColor: "#f8f9fa", border: "1px solid #dee2e6" }}>
                          Date
                        </th>
                        <th style={{ padding: "12px", textAlign: "right", backgroundColor: "#f8f9fa", border: "1px solid #dee2e6" }}>
                          Number of Signups
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {sortedDates.slice(-5).map((date) => (
                        <tr key={date}>
                          <td style={{ padding: "12px", border: "1px solid #dee2e6" }}>{date}</td>
                          <td style={{ padding: "12px", textAlign: "right", border: "1px solid #dee2e6" }}>
                            {signupsOverTime[date]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* Modal for chart details */}
      {selectedChart && (
        <div style={modalOverlayStyle}>
          <div style={modalContentStyle}>
            <div style={modalHeaderStyle}>
              <h2>
                {selectedChart === "bar" && "Active Users vs New Signups"}
                {selectedChart === "line" && "User Signups Over Time"}
                {selectedChart === "pie" && "Gender Distribution"}
                {selectedChart === "doughnut" && "User Status (Active/Inactive)"}
                {selectedChart === "polar" && "Users by Location"}
              </h2>
              <button onClick={closeChartDetail} style={closeButtonStyle}>×</button>
            </div>
            <div style={{ padding: "20px" }}>
              {selectedChart === "bar" && <Bar ref={barChartRef} data={barChartData} options={barChartOptions} />}
              {selectedChart === "line" && <Line ref={lineChartRef} data={lineChartData} options={lineChartOptions} />}
              {selectedChart === "pie" && <Pie ref={pieChartRef} data={pieChartData} options={pieChartOptions} />}
              {selectedChart === "doughnut" && <Doughnut ref={doughnutChartRef} data={doughnutChartData} options={doughnutChartOptions} />}
              {selectedChart === "polar" && <PolarArea ref={polarAreaChartRef} data={polarAreaChartData} options={polarAreaChartOptions} />}
              
              <div style={{ marginTop: "20px" }}>
                <h3>Analysis</h3>
                <p>
                  {selectedChart === "bar" && barChartExplanation}
                  {selectedChart === "line" && lineChartExplanation}
                  {selectedChart === "pie" && pieChartExplanation}
                  {selectedChart === "doughnut" && doughnutChartExplanation}
                  {selectedChart === "polar" && polarAreaChartExplanation}
                </p>
              </div>
              <button
                onClick={() => {
                  if (selectedChart === "bar") downloadChartAsPDF(barChartRef, "Bar_Chart", barChartExplanation);
                  if (selectedChart === "line") downloadChartAsPDF(lineChartRef, "Line_Chart", lineChartExplanation);
                  if (selectedChart === "pie") downloadChartAsPDF(pieChartRef, "Pie_Chart", pieChartExplanation);
                  if (selectedChart === "doughnut") downloadChartAsPDF(doughnutChartRef, "Doughnut_Chart", doughnutChartExplanation);
                  if (selectedChart === "polar") downloadChartAsPDF(polarAreaChartRef, "Polar_Area_Chart", polarAreaChartExplanation);
                }}
                style={buttonStyle}
              >
                Download as PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserCharts;