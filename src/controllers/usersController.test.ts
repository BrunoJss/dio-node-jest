import type { Request } from 'express'
import { UsersController } from "./usersController"
import { makeMockResponse } from '../mocks/mockResponse'

describe("Users Controller", () => {
  const usersController = new UsersController;
  const mockRequest = {} as Request;
  const mockResponse = makeMockResponse();

  test('Deve listar os usuários', () => {
    usersController.listarUsuarios(mockRequest, mockResponse);
    expect(mockResponse.state.status).toBe(200)
    expect(mockResponse.state.json).toHaveLength(4)
  })

  test('Deve criar um novo usuário', () => {
    mockRequest.body = {
      name: 'Brunon'
    }

    usersController.criarUsuario(mockRequest, mockResponse);
    expect(mockResponse.state.status).toBe(201);
    expect(mockResponse.state.json).toMatchObject({'mensagem': `Usuário Brunon criado`})
  })

  test('Não deve criar usuário com nome nulo', () => {
    mockRequest.body = {
      name: ''
    }
    usersController.criarUsuario(mockRequest, mockResponse);
    expect(mockResponse.state.status).toBe(403);
    expect(mockResponse.state.json).toMatchObject({mensagem: "Não é possivel criar usuário sem nome"})
  })
})