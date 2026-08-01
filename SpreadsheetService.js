class SpreadsheetService {

  static getSpreadsheet() {

    return SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);

  }

  static getSheet(sheetName) {

    return this.getSpreadsheet().getSheetByName(sheetName);

  }

}