describe("Users Controller", () => {
  test("Deve somar 1+2", () => {
    //Arrange
    function soma(a: number, b: number ) {
      return a+b
    }

    //Act
    const resultado = soma(1, 2)

    //Assert
    expect(resultado).toBe(3)
  })
})