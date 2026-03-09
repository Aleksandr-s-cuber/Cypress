describe("Тесты библиотека", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.login("bropet@mail.ru", "123");
  });

  it("Добавление книги", () => {
    cy.addBook("Программирование на Python 5-е издание", "Язык программирования", "Мак Лутц");
    cy.contains("Марк Лутц").should("be.visible").true;
  });

  it("Добавление книги в избранное", () => {
    cy.addBookFavorite("Программирование на Python 5-е издание", "Язык программирования", "Марк Лутц");
    cy.contains("Марк Лутц").should("be.visible").true;
  });

  it("Удаление книги из избранного", () => {
    cy.addBookFavorite("Программирование на Python 5-е издание", "Язык программирования", "Марк Лутц");
    cy.contains("Delete from favorite").click();
    cy.contains("Add to favorite").should("be.visible").true;
  });
});