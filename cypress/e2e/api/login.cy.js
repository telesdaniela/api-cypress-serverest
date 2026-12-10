describe('API - Login', () => {

  it('CT02 - email sem @', () => {
    cy.request({    
        method: 'POST',
        url: '/login',
        body: {
            email: 'mariateste.com.br',
            password: 'password123'
        },
        failOnStatusCode: false

    }).then((resposta) => {
        expect(resposta.status).to.eq(400)
        expect(resposta.body.email).to.eq('email deve ser um email válido')

    })

  })

    it('CT03 - email com espaços', () => {
        cy.request({
            method: 'POST',
            url: '/login',
            body: {
                email: 'maria teste@teste.com.br',
                password: 'password123'
            },
            failOnStatusCode: false

        }).then((resposta) => {
            expect(resposta.status).to.eq(400)
            expect(resposta.body.email).to.eq('email deve ser um email válido')


        })

    })

    it('CT04 - email vazio e senha preenchida', () => {
        cy.request({
            method: 'POST',
            url: '/login',
            body: {
                email: '',
                password: 'password123'
            },
            failOnStatusCode: false

        }).then((resposta) => {
            expect(resposta.status).to.eq(400)
            expect(resposta.body.email).to.eq('email não pode ficar em branco')

        })

    })

    it('CT05 - email preenchido e senha vazia', () => {
        cy.request({
            method: 'POST',
            url: '/login',
            body: {
                email: 'mariateste@teste.com.br',
                password: ''
            },
            failOnStatusCode: false

        }).then((resposta) => {
            expect(resposta.status).to.eq(400)
            expect(resposta.body.password).to.eq('password não pode ficar em branco')


        })

    })

    it('CT06 - ambos os campos vazios', () => {
        cy.request({
            method: 'POST',
            url: '/login',
            body: {
                email: '',
                password: ''
            },
            failOnStatusCode: false

        }).then((resposta) => {
            expect(resposta.status).to.eq(400)
            expect(resposta.body.password).to.eq('password não pode ficar em branco')
            expect(resposta.body.email).to.eq('email não pode ficar em branco')


        })

    })

    it('CT07 - email não cadastrado', () => {
        cy.request({
            method: 'POST',
            url: '/login',
            body: {
                email: `naocadastrado_${Date.now()}@teste.com.br`,
                password: 'password123'
            },
            failOnStatusCode: false

        }).then((resposta) => {
            expect(resposta.status).to.eq(401)
            expect(resposta.body.message).to.eq('Email e/ou senha inválidos')

        })

    })


    it('CT09 - password ausente', () => {
        cy.request({
            method: 'POST',
            url: '/login',
            body: {
                email: '`cadastrado_${Date.now()}@teste.com.br`',
        
            },
            failOnStatusCode: false

        }).then((resposta) => {
            expect(resposta.status).to.eq(400)
            expect(resposta.body.password).to.eq('password é obrigatório')

        })

    })

    it('CT10 - campo email ausente', () => {
        cy.request({
            method: 'POST',
            url: '/login',
            body: {
        
                password: 'password123',
            },
            failOnStatusCode: false

        }).then((resposta) => {
            expect(resposta.status).to.eq(400)
            expect(resposta.body.email).to.eq('email é obrigatório')


        })

    })

   
    it('CT08 - senha incorreta', () => {

        const emailCadastrado = {

            "nome": "Maria da Silva",
            "email": `${Date.now()}@teste.com.br`,
            "password": "teste",
            "administrador": "true"

        }

        cy.request({
            method: 'POST',
            url: '/usuarios',
            body: emailCadastrado,

        })

        cy.request({
            method: 'POST',
            url: '/login',
            body: {
                email: emailCadastrado.email,
                password: 'senhaerrada'
            },
            failOnStatusCode: false

        }).then((resposta) => {
            expect(resposta.status).to.eq(401)
            expect(resposta.body.message).to.eq('Email e/ou senha inválidos')


        })

    })


    it('CT01 - Login válido', () => {

        const emailCadastrado = {

            "nome": "Maria da Silva",
            "email": `${Date.now()}@teste.com.br`,
            "password": "teste",
            "administrador": "true"

        }

        cy.request({
            method: 'POST',
            url: '/usuarios',
            body: {
                nome: emailCadastrado.nome,
                email: emailCadastrado.email,
                password: emailCadastrado.password,
                administrador: emailCadastrado.administrador
            },

    

        })
        
        cy.request({
            method: 'POST',
            url: '/login',
            body: {
                email: emailCadastrado.email,
                password: emailCadastrado.password
            },
            failOnStatusCode: false

        }).then((resposta) => {
           expect(resposta.status).to.eq(200)
           expect(resposta.body.message).to.eq('Login realizado com sucesso')
           expect(resposta.body).to.have.property('authorization')


        })

    })

})
