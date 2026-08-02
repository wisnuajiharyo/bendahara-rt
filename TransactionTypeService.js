class TransactionTypeService {

  static getSheet() {

    return SpreadsheetService.getSheet(SHEET.TRANSACTION_TYPES);

  }

  static seed() {

    const sheet = this.getSheet();

    // Already seeded?
    if (sheet.getLastRow() > 1) {
      return;
    }

    const now = new Date();

    const data = [

      [Utilities.getUuid(), TRANSACTION_TYPE.IN, "Jimpitan", true, now],
      [Utilities.getUuid(), TRANSACTION_TYPE.IN, "Donasi", true, now],
      [Utilities.getUuid(), TRANSACTION_TYPE.IN, "Saldo Awal", true, now],

      [Utilities.getUuid(), TRANSACTION_TYPE.OUT, "Top Arisan", true, now],
      [Utilities.getUuid(), TRANSACTION_TYPE.OUT, "Operasional", true, now],
      [Utilities.getUuid(), TRANSACTION_TYPE.OUT, "Pembelian", true, now]

    ];

    sheet.getRange(2, 1, data.length, data[0].length).setValues(data);

  }

  static getByType(type) {

    const sheet = this.getSheet();

    const values = sheet.getDataRange().getValues();

    if (values.length <= 1) {
        return [];
    }

    return values
        .slice(1)
        .filter(row => row[1] === type && row[3] === true)
        .map(row => ({
        id: row[0],
        type: row[1],
        name: row[2]
        }));

    }

    static add(type, name) {

        const sheet = this.getSheet();

        const values = sheet.getDataRange().getValues();

        const normalized = name.trim().toLowerCase();

        // Prevent duplicates
        for (let i = 1; i < values.length; i++) {

            if (
            values[i][1] === type &&
            String(values[i][2]).trim().toLowerCase() === normalized
            ) {

            return {

                id: values[i][0],

                type: values[i][1],

                name: values[i][2]

            };

            }

        }

        const transactionType = {

            id: Utilities.getUuid(),

            type: type,

            name: name.trim()

        };

        sheet.appendRow([

            transactionType.id,

            transactionType.type,

            transactionType.name,

            true,

            new Date()

        ]);

        return transactionType;

        }
    
    static getAll() {

        const sheet = this.getSheet();

        const values = sheet.getDataRange().getValues();

        if (values.length <= 1) {
            return [];
        }

        return values
            .slice(1)
            .filter(row => row[3] === true)
            .map(row => ({

                id: row[0],
                type: row[1],
                name: row[2]

            }));

    }

}