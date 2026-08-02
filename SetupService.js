class SetupService {

  static setupDatabase() {

    const ss = SpreadsheetService.getSpreadsheet();

    // ===========================
    // TRANSACTIONS SHEET
    // ===========================

    let transactionSheet = ss.getSheetByName(SHEET.TRANSACTIONS);

    if (!transactionSheet) {

      transactionSheet = ss.insertSheet(SHEET.TRANSACTIONS);

    } else {

      transactionSheet.clear();

    }

    transactionSheet.appendRow([
      "ID",
      "DATE",
      "TYPE",
      "CATEGORY",
      "DESCRIPTION",
      "AMOUNT",
      "BALANCE",
      "CREATED_AT"
    ]);

    transactionSheet.setFrozenRows(1);

    // ===========================
    // MASTER TRANSACTION TYPES
    // ===========================

    let typeSheet = ss.getSheetByName(SHEET.TRANSACTION_TYPES);

    if (!typeSheet) {

      typeSheet = ss.insertSheet(SHEET.TRANSACTION_TYPES);

    } else {

      typeSheet.clear();

    }

    typeSheet.appendRow([
      "ID",
      "TYPE",
      "NAME",
      "ACTIVE",
      "CREATED_AT"
    ]);

    typeSheet.setFrozenRows(1);

    SpreadsheetApp.flush();

  }

}