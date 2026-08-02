class SetupService {

  static setupDatabase() {

    const ss = SpreadsheetService.getSpreadsheet();

    let sheet = ss.getSheetByName(SHEET.TRANSACTIONS);

    if (!sheet) {

      sheet = ss.insertSheet(SHEET.TRANSACTIONS);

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