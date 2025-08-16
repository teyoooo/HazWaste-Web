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

const ReportsCharts = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [error, setError] = useState(null);
  const [chartOptions, setChartOptions] = useState({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.dataset.label}: ${context.raw}`;
          }
        }
      }
    },
  });

  // Chart refs
  const barChartRef = useRef(null);
  const lineChartRef = useRef(null);
  const pieChartRef = useRef(null);
  const doughnutChartRef = useRef(null);
  const polarAreaChartRef = useRef(null);

  // Theme colors
  const chartColors = {
    backgroundColor: [
      "rgba(255, 99, 132, 0.5)",
      "rgba(54, 162, 235, 0.5)",
      "rgba(255, 206, 86, 0.5)",
      "rgba(75, 192, 192, 0.5)",
      "rgba(153, 102, 255, 0.5)",
      "rgba(255, 159, 64, 0.5)",
      "rgba(199, 199, 199, 0.5)",
      "rgba(83, 102, 255, 0.5)",
      "rgba(40, 159, 33, 0.5)",
    ],
    borderColor: [
      "rgba(255, 99, 132, 1)",
      "rgba(54, 162, 235, 1)",
      "rgba(255, 206, 86, 1)",
      "rgba(75, 192, 192, 1)",
      "rgba(153, 102, 255, 1)",
      "rgba(255, 159, 64, 1)",
      "rgba(199, 199, 199, 1)",
      "rgba(83, 102, 255, 1)",
      "rgba(40, 159, 33, 1)",
    ],
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:4000/api/reports/reports");
      setReports(response.data);
      setError(null);
    } catch (error) {
      console.error("Error fetching reports:", error);
      setError("Failed to load reports data. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const filterReportsByDate = () => {
    if (!dateRange.start && !dateRange.end) return reports;
    
    return reports.filter(report => {
      const reportDate = new Date(report.reportedAt);
      const startDate = dateRange.start ? new Date(dateRange.start) : new Date(0);
      const endDate = dateRange.end ? new Date(dateRange.end) : new Date();
      
      return reportDate >= startDate && reportDate <= endDate;
    });
  };

  const filteredReports = filterReportsByDate();

  // Chart 1: Bar Chart - Number of Reports per Detected Class
  const detectedClassCounts = filteredReports.reduce((acc, report) => {
    acc[report.detectedClass] = (acc[report.detectedClass] || 0) + 1;
    return acc;
  }, {});

  const barChartData = {
    labels: Object.keys(detectedClassCounts),
    datasets: [
      {
        label: "Number of Reports",
        data: Object.values(detectedClassCounts),
        backgroundColor: chartColors.backgroundColor.slice(0, Object.keys(detectedClassCounts).length),
        borderColor: chartColors.borderColor.slice(0, Object.keys(detectedClassCounts).length),
        borderWidth: 1,
      },
    ],
  };

  const mostReportedClass = Object.keys(detectedClassCounts).length > 0 ? 
    Object.keys(detectedClassCounts).reduce((a, b) => detectedClassCounts[a] > detectedClassCounts[b] ? a : b) : 
    "None";
  
  const maxClassReports = Object.values(detectedClassCounts).length > 0 ? 
    Math.max(...Object.values(detectedClassCounts)) : 
    0;

  const barChartExplanation = filteredReports.length
    ? `This chart shows the distribution of reports based on the detected class. 
       The most frequently reported class is "${mostReportedClass}" with ${maxClassReports} reports. 
       This indicates that this class requires immediate attention. 
       For example, on ${new Date().toLocaleDateString()}, there were ${maxClassReports} reports for this class.`
    : "No data available for this chart.";

  // Chart 2: Line Chart - Reports Over Time
  const reportsOverTime = filteredReports.reduce((acc, report) => {
    const date = new Date(report.reportedAt).toLocaleDateString();
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {});

  // Sort dates chronologically
  const sortedDates = Object.keys(reportsOverTime).sort((a, b) => new Date(a) - new Date(b));

  const lineChartData = {
    labels: sortedDates,
    datasets: [
      {
        label: "Reports Over Time",
        data: sortedDates.map(date => reportsOverTime[date]),
        borderColor: "rgba(153, 102, 255, 1)",
        backgroundColor: "rgba(153, 102, 255, 0.2)",
        fill: true,
        tension: 0.3,
      },
    ],
  };

  const dayWithMostReports = sortedDates.length > 0 ? 
    sortedDates.reduce((a, b) => reportsOverTime[a] > reportsOverTime[b] ? a : b) : 
    "None";
  
  const maxDailyReports = Object.values(reportsOverTime).length > 0 ? 
    Math.max(...Object.values(reportsOverTime)) : 
    0;

  const lineChartExplanation = filteredReports.length
    ? `This chart displays the trend of reports over time. 
       The highest number of reports was recorded on "${dayWithMostReports}" with ${maxDailyReports} reports. 
       This suggests a potential spike in activity or issues on that day. 
       For example, on ${new Date().toLocaleDateString()}, there were ${maxDailyReports} reports.`
    : "No data available for this chart.";

  // Chart 3: Pie Chart - Status Distribution
  const statusCounts = filteredReports.reduce((acc, report) => {
    acc[report.status] = (acc[report.status] || 0) + 1;
    return acc;
  }, {});

  const pieChartData = {
    labels: Object.keys(statusCounts),
    datasets: [
      {
        label: "Status Distribution",
        data: Object.values(statusCounts),
        backgroundColor: chartColors.backgroundColor.slice(0, Object.keys(statusCounts).length),
        borderColor: chartColors.borderColor.slice(0, Object.keys(statusCounts).length),
        borderWidth: 1,
      },
    ],
  };

  const mostCommonStatus = Object.keys(statusCounts).length > 0 ? 
    Object.keys(statusCounts).reduce((a, b) => statusCounts[a] > statusCounts[b] ? a : b) : 
    "None";
  
  const maxStatusReports = Object.values(statusCounts).length > 0 ? 
    Math.max(...Object.values(statusCounts)) : 
    0;

  const pieChartExplanation = filteredReports.length
    ? `This chart shows the proportion of reports in different statuses. 
       The majority of reports are in the "${mostCommonStatus}" status, accounting for ${maxStatusReports} reports. 
       This highlights the need for faster resolution processes. 
       For example, on ${new Date().toLocaleDateString()}, ${maxStatusReports} reports were in this status.`
    : "No data available for this chart.";

  // Chart 4: Doughnut Chart - Confidence Level Distribution
  const confidenceLevels = filteredReports.map((report) => report.confidence);

  const doughnutChartData = {
    labels: ["Low Confidence (<50%)", "Medium Confidence (50-80%)", "High Confidence (>80%)"],
    datasets: [
      {
        label: "Confidence Level Distribution",
        data: [
          confidenceLevels.filter((confidence) => confidence < 50).length,
          confidenceLevels.filter((confidence) => confidence >= 50 && confidence <= 80).length,
          confidenceLevels.filter((confidence) => confidence > 80).length,
        ],
        backgroundColor: chartColors.backgroundColor.slice(0, 3),
        borderColor: chartColors.borderColor.slice(0, 3),
        borderWidth: 1,
      },
    ],
  };

  const maxConfidenceCategory = doughnutChartData.datasets[0].data.length > 0 ? 
    doughnutChartData.labels[doughnutChartData.datasets[0].data.indexOf(
      Math.max(...doughnutChartData.datasets[0].data)
    )] : 
    "None";
  
  const maxConfidenceCount = doughnutChartData.datasets[0].data.length > 0 ? 
    Math.max(...doughnutChartData.datasets[0].data) : 
    0;

  const doughnutChartExplanation = filteredReports.length
    ? `This chart categorizes reports based on confidence levels. 
       ${maxConfidenceCount} reports fall under the "${maxConfidenceCategory}" category, 
       indicating the reliability of the detection data. 
       For example, on ${new Date().toLocaleDateString()}, ${maxConfidenceCount} reports were in this category.`
    : "No data available for this chart.";

  // Chart 5: Polar Area Chart - Reports by Location
  const locationCounts = filteredReports.reduce((acc, report) => {
    acc[report.location] = (acc[report.location] || 0) + 1;
    return acc;
  }, {});

  const polarAreaChartData = {
    labels: Object.keys(locationCounts),
    datasets: [
      {
        label: "Reports by Location",
        data: Object.values(locationCounts),
        backgroundColor: chartColors.backgroundColor.slice(0, Object.keys(locationCounts).length),
        borderColor: chartColors.borderColor.slice(0, Object.keys(locationCounts).length),
        borderWidth: 1,
      },
    ],
  };

  const topLocation = Object.keys(locationCounts).length > 0 ? 
    Object.keys(locationCounts).reduce((a, b) => locationCounts[a] > locationCounts[b] ? a : b) : 
    "None";
  
  const maxLocationReports = Object.values(locationCounts).length > 0 ? 
    Math.max(...Object.values(locationCounts)) : 
    0;

  const polarAreaChartExplanation = filteredReports.length
    ? `This chart visualizes the number of reports by location. 
       The location with the highest number of reports is "${topLocation}" with ${maxLocationReports} reports. 
       This suggests that this area requires immediate attention. 
       For example, on ${new Date().toLocaleDateString()}, ${maxLocationReports} reports were from this location.`
    : "No data available for this chart.";

  // Improved PDF generation functions
  const downloadChartAsPDF = async (chartRef, fileName, explanation) => {
    if (!chartRef.current) return;
    
    try {
      const canvas = chartRef.current.canvas;
      const imgData = await html2canvas(canvas).then((canvas) => canvas.toDataURL("image/png"));
      const pdf = new jsPDF('p', 'mm', 'a4');

      // Add watermark
      pdf.setFontSize(60);
      pdf.setTextColor(230, 230, 230);
      pdf.text('TUP-T', 70, 150, null, 45);
      pdf.setTextColor(0, 0, 0);

      // Add header with logo and information
      pdf.setFontSize(16);
      pdf.setTextColor(0, 0, 128);
      pdf.setFont('helvetica', 'bold');
      pdf.text("TECHNOLOGICAL UNIVERSITY OF THE PHILIPPINES - TAGUIG", 15, 20);
      
      pdf.setFontSize(12);
      pdf.setTextColor(0, 0, 0);
      pdf.setFont('helvetica', 'normal');
      pdf.text("BACHELOR OF SCIENCE IN INFORMATION TECHNOLOGY", 15, 27);
      
      pdf.setFontSize(10);
      pdf.text("Km. 14 East Service Road, Western Bicutan, Taguig City 1630, Metro Manila, Philippines", 15, 34);
      
      // Add report title with decorative line
      pdf.setFontSize(14);
      pdf.setTextColor(0, 100, 0);
      pdf.setFont('helvetica', 'bold');
      pdf.text("WASTE MANAGEMENT SYSTEM REPORT", 15, 44);
      pdf.setDrawColor(0, 100, 0);
      pdf.line(15, 46, 195, 46);

      // Add date range if applied
      if (dateRange.start || dateRange.end) {
        pdf.setFontSize(10);
        pdf.setTextColor(0, 0, 0);
        const startDateText = dateRange.start ? new Date(dateRange.start).toLocaleDateString() : "earliest";
        const endDateText = dateRange.end ? new Date(dateRange.end).toLocaleDateString() : "latest";
        pdf.text(`Date Range: ${startDateText} to ${endDateText}`, 15, 54);
      }

      // Add chart title
      pdf.setFontSize(12);
      pdf.setTextColor(0, 0, 128);
      pdf.text(fileName.replace(/_/g, ' '), 15, 64);

      // Add chart image with border
      pdf.setDrawColor(200, 200, 200);
      pdf.rect(15, 70, 180, 90);
      pdf.addImage(imgData, "PNG", 20, 75, 170, 80);

      // Add explanation with styled background
      pdf.setFillColor(240, 248, 255);
      pdf.rect(15, 165, 180, 80, 'F');
      pdf.setDrawColor(200, 200, 200);
      pdf.rect(15, 165, 180, 80);
      
      pdf.setFontSize(11);
      pdf.setTextColor(0, 0, 0);
      pdf.setFont('helvetica', 'normal');
      
      const splitExplanation = pdf.splitTextToSize(explanation, 170);
      pdf.text(splitExplanation, 20, 175);

      // Add footer with page numbers and generated timestamp
      pdf.setFontSize(8);
      pdf.setTextColor(100, 100, 100);
      const pageCount = pdf.internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        pdf.setPage(i);
        pdf.text(`Page ${i} of ${pageCount}`, 190, 287, null, "right");
        pdf.text(`Generated on: ${new Date().toLocaleString()}`, 15, 287);
      }

      // Add confidential stamp to first page
      pdf.setPage(1);
      pdf.setFontSize(20);
      pdf.setTextColor(255, 0, 0, 0.1);
      pdf.text("CONFIDENTIAL", 105, 150, null, "center");
      pdf.setTextColor(255, 0, 0);
      pdf.setFontSize(12);
      pdf.text("CONFIDENTIAL", 170, 20, null, "right");

      pdf.save(`${fileName}_${new Date().toISOString().slice(0,10)}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    }
  };

  const generateOverallPDF = async () => {
    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      // Add watermark to all pages
      pdf.setFontSize(60);
      pdf.setTextColor(230, 230, 230);
      pdf.text('TUP-T', 70, 150, null, 45);
      pdf.setTextColor(0, 0, 0);

      // Cover page
      pdf.setFontSize(24);
      pdf.setTextColor(0, 0, 128);
      pdf.setFont('helvetica', 'bold');
      pdf.text("WASTE MANAGEMENT SYSTEM", 105, 80, null, "center");
      pdf.text("COMPREHENSIVE REPORT", 105, 90, null, "center");
      
      pdf.setFontSize(16);
      pdf.text("TECHNOLOGICAL UNIVERSITY OF THE PHILIPPINES - TAGUIG", 105, 110, null, "center");
      
      pdf.setFontSize(12);
      pdf.setTextColor(0, 0, 0);
      pdf.setFont('helvetica', 'normal');
      pdf.text("BACHELOR OF SCIENCE IN INFORMATION TECHNOLOGY", 105, 120, null, "center");
      
      // Add decorative elements
      pdf.setDrawColor(0, 100, 0);
      pdf.line(50, 130, 160, 130);
      
      // Add date range if applied
      if (dateRange.start || dateRange.end) {
        pdf.setFontSize(10);
        const startDateText = dateRange.start ? new Date(dateRange.start).toLocaleDateString() : "earliest";
        const endDateText = dateRange.end ? new Date(dateRange.end).toLocaleDateString() : "latest";
        pdf.text(`Date Range: ${startDateText} to ${endDateText}`, 105, 140, null, "center");
      }
      
      // Add generated timestamp
      pdf.setFontSize(10);
      pdf.text(`Generated on: ${new Date().toLocaleString()}`, 105, 250, null, "center");
      
      // Add confidential stamp
      pdf.setFontSize(20);
      pdf.setTextColor(255, 0, 0, 0.1);
      pdf.text("CONFIDENTIAL", 105, 180, null, "center");
      
      // Table of Contents Page
      pdf.addPage();
      pdf.setFontSize(16);
      pdf.setTextColor(0, 0, 128);
      pdf.text("TABLE OF CONTENTS", 15, 20);
      pdf.setDrawColor(0, 100, 0);
      pdf.line(15, 22, 60, 22);
      
      pdf.setFontSize(12);
      pdf.setTextColor(0, 0, 0);
      let tocY = 40;
      const sections = [
        "Executive Summary",
        "Reports by Detected Class",
        "Reports Over Time",
        "Status Distribution",
        "Confidence Level Analysis",
        "Reports by Location",
        "Key Insights"
      ];
      
      sections.forEach((section, index) => {
        pdf.text(section, 20, tocY);
        pdf.text(`...................... ${index + 2}`, 180, tocY, null, "right");
        tocY += 10;
      });
      
      // Executive Summary Page
      pdf.addPage();
      pdf.setFontSize(16);
      pdf.setTextColor(0, 0, 128);
      pdf.text("EXECUTIVE SUMMARY", 15, 20);
      pdf.setDrawColor(0, 100, 0);
      pdf.line(15, 22, 60, 22);
      
      pdf.setFontSize(11);
      pdf.setTextColor(0, 0, 0);
      
      const summaryText = filteredReports.length 
        ? `This comprehensive report summarizes ${filteredReports.length} waste management reports collected by our system. 
           The analysis reveals key patterns and trends in waste detection across the campus.
           
           Key Findings:
           - The most common waste type detected is "${mostReportedClass}" (${maxClassReports} reports)
           - Peak activity was recorded on ${dayWithMostReports} with ${maxDailyReports} reports
           - Majority of reports (${maxStatusReports}) are in "${mostCommonStatus}" status
           - The area "${topLocation}" requires immediate attention (${maxLocationReports} reports)
           
           Recommendations:
           1. Prioritize cleanup efforts for "${mostReportedClass}" waste
           2. Investigate the spike in reports on ${dayWithMostReports}
           3. Address the backlog of "${mostCommonStatus}" reports
           4. Focus resources on the "${topLocation}" area`
        : "No data available for analysis in the selected time period.";
      
      const summaryLines = pdf.splitTextToSize(summaryText, 180);
      pdf.text(summaryLines, 20, 35);
      
   // Add summary statistics box
if (filteredReports.length) {
  pdf.setFillColor(240, 248, 255);
  pdf.rect(20, 120, 170, 50, 'F');
  pdf.setDrawColor(200, 200, 200);
  pdf.rect(20, 120, 170, 50);
  
  pdf.setFontSize(12);
  pdf.setTextColor(0, 0, 128);
  pdf.text("Quick Statistics", 25, 130);
  
  pdf.setFontSize(10);
  pdf.setTextColor(0, 0, 0);
  
  // Calculate average confidence safely
  const averageConfidence = confidenceLevels.length > 0 
    ? (confidenceLevels.reduce((sum, confidence) => sum + confidence, 0) / confidenceLevels.length).toFixed(2)
    : 0;
  
  pdf.text(`Total Reports: ${filteredReports.length}`, 25, 140);
  pdf.text(`Average Confidence: ${averageConfidence}%`, 25, 150);
  pdf.text(`Unique Locations: ${Object.keys(locationCounts).length}`, 100, 140);
  pdf.text(`Unique Waste Types: ${Object.keys(detectedClassCounts).length}`, 100, 150);
}
      const charts = [
        {
          ref: barChartRef,
          title: "REPORTS BY DETECTED CLASS",
          explanation: barChartExplanation,
        },
        {
          ref: lineChartRef,
          title: "REPORTS OVER TIME",
          explanation: lineChartExplanation,
        },
        {
          ref: pieChartRef,
          title: "STATUS DISTRIBUTION",
          explanation: pieChartExplanation,
        },
        {
          ref: doughnutChartRef,
          title: "CONFIDENCE LEVEL ANALYSIS",
          explanation: doughnutChartExplanation,
        },
        {
          ref: polarAreaChartRef,
          title: "REPORTS BY LOCATION",
          explanation: polarAreaChartExplanation,
        },
      ];

      for (let i = 0; i < charts.length; i++) {
        if (!charts[i].ref.current) continue;
        
        const canvas = charts[i].ref.current.canvas;
        const imgData = await html2canvas(canvas).then((canvas) => canvas.toDataURL("image/png"));
        
        pdf.addPage();
        
        // Add section header
        pdf.setFontSize(16);
        pdf.setTextColor(0, 0, 128);
        pdf.text(charts[i].title, 15, 20);
        pdf.setDrawColor(0, 100, 0);
        pdf.line(15, 22, pdf.getStringUnitWidth(charts[i].title) * 16 + 15, 22);
        
        // Add chart with border
        pdf.setDrawColor(200, 200, 200);
        pdf.rect(15, 30, 180, 100);
        pdf.addImage(imgData, "PNG", 20, 35, 170, 90);
        
        // Add analysis section
        pdf.setFillColor(245, 245, 245);
        pdf.rect(15, 135, 180, 60, 'F');
        pdf.setDrawColor(200, 200, 200);
        pdf.rect(15, 135, 180, 60);
        
        pdf.setFontSize(11);
        pdf.setTextColor(0, 0, 0);
        const explanationLines = pdf.splitTextToSize(charts[i].explanation, 170);
        pdf.text(explanationLines, 20, 145);
      }
      
      // Key Insights Page
      pdf.addPage();
      pdf.setFontSize(16);
      pdf.setTextColor(0, 0, 128);
      pdf.text("KEY INSIGHTS & RECOMMENDATIONS", 15, 20);
      pdf.setDrawColor(0, 100, 0);
      pdf.line(15, 22, 100, 22);
      
      pdf.setFontSize(11);
      pdf.setTextColor(0, 0, 0);
      
      const insightsText = filteredReports.length > 0
        ? [
            "Trend Analysis:",
            `- ${reportsOverTime[sortedDates[sortedDates.length - 1]] > reportsOverTime[sortedDates[sortedDates.length - 2]] 
               ? "Reports are increasing compared to previous periods." 
               : "Reports are decreasing compared to previous periods."}`,
            "",
            "Priority Recommendations:",
            `1. Focus on addressing "${mostReportedClass}" waste type as it's the most reported`,
            `2. Allocate more resources to "${topLocation}" which has the highest report volume`,
            `3. Improve resolution time for "${mostCommonStatus}" reports`,
            `4. ${maxConfidenceCategory.includes("Low") 
                ? "Investigate detection accuracy for low-confidence reports" 
                : "Maintain current detection methods given high confidence levels"}`,
            "",
            "Long-term Suggestions:",
            "- Implement targeted awareness campaigns for frequent waste types",
            "- Optimize waste collection routes based on location data",
            "- Set up additional bins in high-report areas"
          ].join('\n')
        : "No data available for generating insights. Please adjust filters or refresh data.";
      
      const insightsLines = pdf.splitTextToSize(insightsText, 180);
      pdf.text(insightsLines, 20, 35);
      
      // Add footer to all pages
      const pageCount = pdf.internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        pdf.setPage(i);
        
        // Footer line
        pdf.setDrawColor(200, 200, 200);
        pdf.line(15, 280, 195, 280);
        
        // Page numbers and timestamp
        pdf.setFontSize(8);
        pdf.setTextColor(100, 100, 100);
        pdf.text(`Page ${i} of ${pageCount}`, 190, 287, null, "right");
        pdf.text(`Generated on: ${new Date().toLocaleString()}`, 15, 287);
        
        // Add footer text
        pdf.text("TUP-T Waste Management System - Confidential Report", 105, 287, null, "center");
      }

      pdf.save(`WMS_Complete_Report_${new Date().toISOString().slice(0,10)}.pdf`);
    } catch (error) {
      console.error("Error generating complete PDF:", error);
      alert("Failed to generate complete PDF. Please try again.");
    }
  };

  // Helper function to render each chart section
  const renderChartSection = (title, chartComponent, explanation, chartRef, fileName) => {
    return (
      <div className="chart-container" style={{ 
        display: activeTab === "all" || activeTab === fileName.toLowerCase() ? "block" : "none",
        marginBottom: "40px", 
        backgroundColor: "#ffffff", 
        borderRadius: "8px",
        padding: "20px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ marginBottom: "15px", color: "#333" }}>{title}</h2>
        <div style={{ height: "300px", marginBottom: "20px" }}>
          {chartComponent}
        </div>
        <div style={{ backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "5px", marginBottom: "15px" }}>
          <h4 style={{ marginBottom: "5px", color: "#555" }}>Analysis</h4>
          <p style={{ fontSize: "14px", lineHeight: "1.5" }}>{explanation}</p>
        </div>
        <button 
          onClick={() => downloadChartAsPDF(chartRef, fileName, explanation)}
          style={{
            backgroundColor: "#4CAF50",
            color: "white",
            padding: "10px 15px",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            marginRight: "10px",
            transition: "background-color 0.3s"
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = "#45a049"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#4CAF50"}
        >
          Download as PDF
        </button>
      </div>
    );
  };

  return (
    <div style={{ 
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      padding: "20px",
      maxWidth: "1200px",
      margin: "0 auto",
      backgroundColor: "#f5f7fa"
    }}>
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: "20px",
        backgroundColor: "#2c3e50",
        padding: "15px 20px",
        borderRadius: "8px",
        color: "white"
      }}>
        <h1 style={{ margin: 0 }}>Waste Management Dashboard</h1>
        <div>
          <span>Reports: {filteredReports.length}</span>
        </div>
      </div>

      {error && (
        <div style={{ 
          backgroundColor: "#ffebee", 
          color: "#c62828", 
          padding: "10px", 
          borderRadius: "5px", 
          marginBottom: "20px" 
        }}>
          {error}
        </div>
      )}

      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        marginBottom: "20px",
        flexWrap: "wrap",
        gap: "10px"
      }}>
        <div style={{ 
          display: "flex",
          backgroundColor: "#fff",
          borderRadius: "5px",
          overflow: "hidden",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
        }}>
          <button 
            onClick={() => setActiveTab("all")}
            style={{ 
              padding: "10px 15px", 
              border: "none",
              backgroundColor: activeTab === "all" ? "#3498db" : "#f8f9fa",
              color: activeTab === "all" ? "white" : "#333",
              cursor: "pointer"
            }}
          >
            All Charts
          </button>
          <button 
            onClick={() => setActiveTab("bar_chart")}
            style={{ 
              padding: "10px 15px", 
              border: "none",
              backgroundColor: activeTab === "bar_chart" ? "#3498db" : "#f8f9fa",
              color: activeTab === "bar_chart" ? "white" : "#333",
              cursor: "pointer"
            }}
          >
            Classes
          </button>
          <button 
            onClick={() => setActiveTab("line_chart")}
            style={{ 
              padding: "10px 15px", 
              border: "none",
              backgroundColor: activeTab === "line_chart" ? "#3498db" : "#f8f9fa",
              color: activeTab === "line_chart" ? "white" : "#333",
              cursor: "pointer"
            }}
          >
            Timeline
          </button>
          <button 
            onClick={() => setActiveTab("pie_chart")}
            style={{ 
              padding: "10px 15px", 
              border: "none",
              backgroundColor: activeTab === "pie_chart" ? "#3498db" : "#f8f9fa",
              color: activeTab === "pie_chart" ? "white" : "#333",
              cursor: "pointer"
            }}
          >
            Status
          </button>
          <button 
            onClick={() => setActiveTab("doughnut_chart")}
            style={{ 
              padding: "10px 15px", 
              border: "none",
              backgroundColor: activeTab === "doughnut_chart" ? "#3498db" : "#f8f9fa",
              color: activeTab === "doughnut_chart" ? "white" : "#333",
              cursor: "pointer"
            }}
          >
            Confidence
          </button>
          <button 
            onClick={() => setActiveTab("polar_area_chart")}
            style={{ 
              padding: "10px 15px", 
              border: "none",
              backgroundColor: activeTab === "polar_area_chart" ? "#3498db" : "#f8f9fa",
              color: activeTab === "polar_area_chart" ? "white" : "#333",
              cursor: "pointer"
            }}
          >
            Locations
          </button>
        </div>

        <div style={{ 
          display: "flex", 
          alignItems: "center",
          gap: "10px"
        }}>
          <div style={{ 
            display: "flex", 
            backgroundColor: "#fff",
            borderRadius: "5px",
            padding: "5px 10px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
          }}>
            <div style={{ display: "flex", alignItems: "center", marginRight: "10px" }}>
              <label htmlFor="start-date" style={{ marginRight: "5px", fontSize: "14px" }}>From:</label>
              <input 
                type="date" 
                id="start-date"
                value={dateRange.start}
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                style={{ padding: "5px", border: "1px solid #ddd", borderRadius: "4px" }}
              />
            </div>
            <div style={{ display: "flex", alignItems: "center" }}>
              <label htmlFor="end-date" style={{ marginRight: "5px", fontSize: "14px" }}>To:</label>
              <input 
                type="date" 
                id="end-date"
                value={dateRange.end}
                onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                style={{ padding: "5px", border: "1px solid #ddd", borderRadius: "4px" }}
              />
            </div>
          </div>
          <button 
            onClick={() => setDateRange({ start: "", end: "" })}
            style={{ 
              backgroundColor: "#f44336",
              color: "white",
              padding: "8px 12px",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Reset
          </button>
        </div>
      </div>

      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        marginBottom: "30px" 
      }}>
        <button 
          onClick={generateOverallPDF} 
          style={{
            backgroundColor: "#3f51b5",
            color: "white",
            padding: "12px 20px",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
            transition: "background-color 0.3s"
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = "#303f9f"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#3f51b5"}
        >
          <span style={{ marginRight: "8px" }}>📊</span>
          Download Complete Report
        </button>
        
        <button 
          onClick={fetchReports} 
          style={{
            backgroundColor: "#ff9800",
            color: "white",
            padding: "12px 20px",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
            transition: "background-color 0.3s"
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = "#f57c00"}
          onMouseOut={(e) => e.target.style.backgroundColor = "#ff9800"}
          disabled={loading}
        >
          <span style={{ marginRight: "8px" }}>🔄</span>
          {loading ? "Loading..." : "Refresh Data"}
        </button>
      </div>

      {loading ? (
        <div style={{ 
          display: "flex", 
          justifyContent: "center", 
          alignItems: "center", 
          height: "300px",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
        }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ 
              border: "4px solid #f3f3f3",
              borderTop: "4px solid #3498db",
              borderRadius: "50%",
              width: "40px",
              height: "40px",
              margin: "0 auto 20px auto",
              animation: "spin 2s linear infinite",
            }}>
              {/* Add a keyframe animation for the spinner in your CSS */}
            </div>
            <p>Loading chart data...</p>
          </div>
        </div>
      ) : filteredReports.length === 0 ? (
        <div style={{ 
          padding: "30px", 
          textAlign: "center", 
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
        }}>
          <h3>No data available for the selected filters</h3>
          <p>Try changing the date range or refreshing the data.</p>
        </div>
      ) : (
        <>
          {renderChartSection(
            "Bar Chart - Number of Reports per Detected Class",
            <Bar ref={barChartRef} data={barChartData} options={chartOptions} />,
            barChartExplanation,
            barChartRef,
            "Bar_Chart"
          )}

          {renderChartSection(
            "Line Chart - Reports Over Time",
            <Line ref={lineChartRef} data={lineChartData} options={chartOptions} />,
            lineChartExplanation,
            lineChartRef,
            "Line_Chart"
          )}

          {renderChartSection(
            "Pie Chart - Status Distribution",
            <Pie ref={pieChartRef} data={pieChartData} options={chartOptions} />,
            pieChartExplanation,
            pieChartRef,
            "Pie_Chart"
          )}

          {renderChartSection(
            "Doughnut Chart - Confidence Level Distribution",
            <Doughnut ref={doughnutChartRef} data={doughnutChartData} options={chartOptions} />,
            doughnutChartExplanation,
            doughnutChartRef,
            "Doughnut_Chart"
          )}

          {renderChartSection(
            "Polar Area Chart - Reports by Location",
            <PolarArea ref={polarAreaChartRef} data={polarAreaChartData} options={chartOptions} />,
            polarAreaChartExplanation,
            polarAreaChartRef,
            "Polar_Area_Chart"
          )}
        </>
      )}

      <div style={{ 
        marginTop: "30px", 
        backgroundColor: "#ffffff", 
        borderRadius: "8px",
        padding: "20px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ marginBottom: "15px", color: "#333" }}>Additional Insights</h2>
        
        {filteredReports.length > 0 ? (
          <div>
            <p><strong>Total Reports:</strong> {filteredReports.length}</p>
            <p><strong>Average Confidence:</strong> {(confidenceLevels.reduce((sum, confidence) => sum + confidence, 0) / confidenceLevels.length).toFixed(2)}%</p>
            <p><strong>Trend Analysis:</strong> {
              sortedDates.length > 1 
                ? reportsOverTime[sortedDates[sortedDates.length - 1]] > reportsOverTime[sortedDates[sortedDates.length - 2]]
                  ? "Reports are increasing compared to previous periods."
                  : "Reports are decreasing compared to previous periods."
                : "Not enough data to determine trend."
            }</p>
            <p><strong>Recommendation:</strong> {
              mostReportedClass !== "None"
                ? `Focus on addressing "${mostReportedClass}" waste type as it's the most reported.`
                : "No specific recommendations available due to insufficient data."
            }</p>
          </div>
        ) : (
          <p>No data available for analysis. Please adjust filters or refresh data.</p>
        )}
      </div>

      <footer style={{ 
        marginTop: "50px", 
        textAlign: "center", 
        padding: "20px 0", 
        borderTop: "1px solid #ddd",
        color: "#666",
        fontSize: "14px"
      }}>
        <p>© 2025 Technological University of the Philippines - Taguig</p>
        <p>Waste Management System - All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default ReportsCharts;