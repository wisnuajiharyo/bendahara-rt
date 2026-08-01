class SetupService {

  static setupDatabase() {

    const ss = SpreadsheetService.getSpreadsheet();

    let sheet = ss.getSheetByName(CONFIG.SHEETS.TRANSACTIONS);

    if (!sheet) {

      sheet = ss.insertSheet(CONFIG.SHEETS.TRANSACTIONS);

    } else {

      sheet.clear();

    }

    sheet.appendRow([
        "ID",
        "DATE",
        "TYPE",
        "CATEGORY",
        "DESCRIPTION",
        "AMOUNT",
        "BALANCE",
        "CREATED_AT"
    ]);

    sheet.setFrozenRows(1);

    SpreadsheetApp.flush();

  }

}