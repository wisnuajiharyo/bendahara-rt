class TransactionService {

  static save(data){

    const sheet = SpreadsheetService.getSheet(SHEET.TRANSACTIONS);

    const balance = this.getCurrentBalance();

    const newBalance =
      data.type === TRANSACTION_TYPE.IN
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

    const sheet = SpreadsheetService.getSheet(SHEET.TRANSACTIONS);

    const values = sheet.getDataRange().getValues();

    if(values.length <= 1){

      return 0;

    }

    return Number(values[values.length-1][6]);

  }

  static getAll() {

        const sheet = SpreadsheetService.getSheet(SHEET.TRANSACTIONS);

        const values = sheet.getDataRange().getValues();

        if (values.length <= 1) {
            return [];
        }

        const rows = values.slice(1);

        return rows.map(row => ({

            id: String(row[0]),
            date: Utilities.formatDate(
                new Date(row[1]),
                Session.getScriptTimeZone(),
                "yyyy-MM-dd"
            ),
            type: String(row[2]),
            category: String(row[3]),
            description: String(row[4]),
            amount: Number(row[5]),
            balance: Number(row[6]),
            createdAt: Utilities.formatDate(
                new Date(row[7]),
                Session.getScriptTimeZone(),
                "yyyy-MM-dd HH:mm:ss"
            )

        }));

    }

}