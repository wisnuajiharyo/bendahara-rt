function onOpen() {

  SpreadsheetApp.getUi()

    .createMenu("Bendahara RT")

    .addItem("Setup Database", "setupDatabase")

    .addToUi();

}