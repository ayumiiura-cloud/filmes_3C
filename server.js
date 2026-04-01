import Fastify from 'fastify'
import { Pool } from 'pg'
import cors from '@fastify/cors'

const sql = new Pool({
    user: "postgres",
    password: "senai",
    host: "localhost",
    port: 5432,
    database: "filmes"
})

const servidor = Fastify()

servidor.register(cors,{
    origin: '*'
})

servidor.get('/filmes', async () => {
    const resultado = await sql.query('select * from filme')
    return resultado.rows
})

servidor.post('/filmes', async (request, reply) => {
    const { titulo, genero, diretor, ano } = request.body

    if (!titulo || !genero || !diretor || !ano) {
        return reply.status(400).send({ error: 'Título, gênero, diretor e ano são obrigatórios!' })
    }

    await sql.query(
        'INSERT INTO filme (titulo, genero, diretor, ano) VALUES ($1, $2, $3, $4)',
        [titulo, genero, diretor, ano]
    )

    reply.status(201).send({ mensagem: 'Filme cadastrado com sucesso!' })
})

servidor.listen({
    port: 3000
})