function doGet() {

  return HtmlService
    .createTemplateFromFile("index")
    .evaluate()
    .setTitle("Bendahara RT");

}

function include(filename) {

  return HtmlService
    .createHtmlOutputFromFile(filename)
    .getContent();

}

function setupDatabase() {

  SetupService.setupDatabase();

}

function testSave(){

  const balance = TransactionService.save({

    date : new Date(),

    type : "OUT",

    category : "Top Arisan",

    description : "Testing Pengeluaran",

    amount : 20000

  });

  Logger.log(balance);

}