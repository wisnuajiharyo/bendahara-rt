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

function saveTransaction(data) {

  return TransactionService.save(data);

}

function getCurrentBalance() {

  return TransactionService.getCurrentBalance();

}

function getTransactions() {

  Logger.log("WEBAPP CALLED");

  const data = TransactionService.getAll();

  Logger.log("TYPE = " + typeof data);
  Logger.log("IS ARRAY = " + Array.isArray(data));
  Logger.log(JSON.stringify(data));

  return data;

}

function seedTransactionTypes() {

  TransactionTypeService.seed();

}

function getTransactionTypes(type) {

  return TransactionTypeService.getByType(type);

}

function addTransactionType(type, name){

  return TransactionTypeService.add(type, name);

}

function getAllTransactionTypes() {

    return TransactionTypeService.getAll();

}

function testSave(){

  const balance = TransactionService.save({

    date : new Date(),

    type: TRANSACTION_TYPE.OUT,

    category : "Top Arisan",

    description : "Testing Pengeluaran",

    amount : 20000

  });

  Logger.log(balance);

}

function testGetAll() {

  const result = TransactionService.getAll();

  Logger.log(result);

}

function testApiGetTransactions() {

  const result = getTransactions();

  Logger.log(result);

  return result;

}

function testGetTransactionTypes() {

  const result = getTransactionTypes(TRANSACTION_TYPE.IN);

  Logger.log(result);

}