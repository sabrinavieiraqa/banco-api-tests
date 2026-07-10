const request = require('supertest');
const { expect } = require('chai');
require('dotenv').config();
const { getToken } = require('../helpers/autenticacao');
const postTransferencias = require('../fixtures/postTransferencias.json');

describe('Transferencias', () => {
    let token;

    beforeEach(async () => {
        token = await getToken('julio.lima', '123456');
    });

    describe('POST /transferencias', () => {
        it('should return success with a 201 status code when the transfer amount is equal to or greater than R$10.00', async () => {
            const bodyTransferencias = { ...postTransferencias };
            const response = await request(process.env.BASE_URL)
                .post('/transferencias')
                .set('Content-Type', 'application/json')
                .set('Authorization', `Bearer ${token}`)
                .send(bodyTransferencias);

            expect(response.status).to.equal(201);
            console.log(response.body);
        });

        it('should return failure with a 422 status code when the transfer amount is below R$10.00', async () => {
            const bodyTransferencias = { ...postTransferencias };
            bodyTransferencias.valor = 5;

            const response = await request(process.env.BASE_URL)
                .post('/transferencias')
                .set('Content-Type', 'application/json')
                .set('Authorization', `Bearer ${token}`)
                .send(bodyTransferencias);

            expect(response.status).to.equal(422);
            console.log(response.body);
        });
    });

    describe('GET /transferencias/{id}', () => {
        it('should return success with a 200 status code when the transfer ID exists', async () => {
            const response = await request(process.env.BASE_URL)
                .get('/transferencias/5')
                .set('Authorization', `Bearer ${token}`);

            expect(response.status).to.equal(200);
            expect(response.body.id).to.equal(5)
            expect(response.body.id).to.be.a('number')
            expect(response.body.conta_origem_id).to.equal(2)
            expect(response.body.conta_destino_id).to.equal(1)
            expect(response.body.valor).to.equal(100.00)
        });
    });

    describe('GET /transferencias?page=1&limit=10', () => {
        it('should return success with a 200 status code when retrieving all transfers', async () => {
            const response = await request(process.env.BASE_URL)
                .get('/transferencias?page=1&limit=10')
                .set('Authorization', `Bearer ${token}`);

            expect(response.status).to.equal(200);
            expect(response.body.limit).to.equal(10);
            expect(response.body.transferencias).to.have.lengthOf(10);
        });
    });
});