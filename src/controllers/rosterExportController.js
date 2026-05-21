const { exportRosterToCsv, exportRosterToPdf, shareRosterViaEmail } = require("../services/rosterExportService");

exports.exportRoster = async (req, res) => {
  try {
    const { rosterId, format } = req.query;
    if (!rosterId || !format) {
      return res.status(400).json({ message: "Roster ID and format are required." });
    }

    let fileContent;
    let fileName;
    let contentType;

    if (format === "csv") {
      fileContent = await exportRosterToCsv(rosterId);
      fileName = `roster-${rosterId}.csv`;
      contentType = "text/csv";
    } else if (format === "pdf") {
      fileContent = await exportRosterToPdf(rosterId);
      fileName = `roster-${rosterId}.pdf`;
      contentType = "application/pdf";
    } else {
      return res.status(400).json({ message: "Invalid export format. Supported formats are csv and pdf." });
    }

    res.setHeader("Content-Disposition", `attachment; filename=${fileName}`);
    res.setHeader("Content-Type", contentType);
    res.send(fileContent);

  } catch (error) {
    console.error("Error exporting roster:", error);
    res.status(500).json({ message: "Error exporting roster", error: error.message });
  }
};

exports.shareRoster = async (req, res) => {
  try {
    const { rosterId, recipientEmail } = req.body;
    if (!rosterId || !recipientEmail) {
      return res.status(400).json({ message: "Roster ID and recipient email are required." });
    }

    const result = await shareRosterViaEmail(rosterId, recipientEmail);

    res.status(200).json(result);
  } catch (error) {
    console.error("Error sharing roster:", error);
    res.status(500).json({ message: "Error sharing roster", error: error.message });
  }
};
