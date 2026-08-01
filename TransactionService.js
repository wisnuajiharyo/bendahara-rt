class TransactionService {

  static save(data){

    const sheet = SpreadsheetService.getSheet(CONFIG.SHEETS.TRANSACTIONS);

    const balance = this.getCurrentBalance();

    const newBalance =
      data.type === "IN"
      ? balance + data.amount
      : balance - data.amount;

    sheet.appendRow([

      Utilities.getUuid(),

      data.date,

      data.type,

      data.category,

      data.description,

      data.amount,

      newBalance,

      new Date()

    ]);

    return newBalance;

  }

  static getCurrentBalance(){

    const sheet = SpreadsheetService.getSheet(CONFIG.SHEETS.TRANSACTIONS);

    const values = sheet.getDataRange().getValues();

    if(values.length <= 1){

      return 0;

    }

    return Number(values[values.length-1][6]);

  }

}