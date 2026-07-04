const request = require('supertest');
const { expect } = require('chai');
require ('dotenv').config();
const { getToken } = require('../helpers/autenticacao');

describe('Transferencias', () => {
    describe('POST /transferencias', () => {
        it('should return success with a 201 status code when the transfer amount is equal to or greater than R$10.00', async () => {            
            const token = await getToken('julio.lima', '123456');

            const response = await request(process.env.BASE_URL)
                .post('/transferencias')
                .set('Content-Type', 'application/json')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    contaOrigem: 1,
                    contaDestino: 2,
                    valor: 250,
                    token: ""
                });
            expect(response.status).to.equal(201);
            console.log(response.body);
        });

        it('should return failure with a 422 status code when the transfer amount is below R$10.00', async () => {
            const token = await getToken('julio.lima', '123456');

            const response = await request(process.env.BASE_URL)
                .post('/transferencias')
                .set('Content-Type', 'application/json')
                .set('Authorization', `Bearer ${token}`)
                .send({
                    contaOrigem: 1,
                    contaDestino: 2,
                    valor: 5,
                    token: ""
                });
            expect(response.status).to.equal(422);
            console.log(response.body);
        });
    });
});