// antes de executar esta migration crie o banco de dados (schema) definido por DB_NAME manualmente no MySQL
//
// pode fazer isso executando o comando
// CREATE DATABASE IF NOT EXISTS <DB_NAME>;
//
// CASO não deseje usar migrations, na pasta banco-de-dados tem o script que pode ser importado para criar a base de dados clinica
//

exports.up = function (knex) {
  return knex.schema.createTable('pacientes', function (table) {
    table.increments('id').primary();
    table.string('nome', 120).notNullable();
    table.date('data_nascimento').notNullable();
    table.string('cpf', 14).notNullable().unique();
    table.string('telefone', 15).notNullable();
    table.text('queixa');
    table.enu('status', ['nao_atendido', 'em_atendimento', 'atendido']).notNullable().defaultTo('nao_atendido');
    table.timestamp('criado_em').defaultTo(knex.fn.now());
  });
};

exports.down = function (knex) {
  return knex.schema.dropTable('pacientes');
};
