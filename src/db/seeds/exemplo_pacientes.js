exports.seed = async function (knex) {
  await knex('pacientes').del();

  await knex('pacientes').insert([
    {
      nome: 'Maria Oliveira',
      data_nascimento: '1980-01-15',
      cpf: '111.222.333-44',
      telefone: '11911112222',
      queixa: 'Dor de cabeça e febre há 2 dias',
      status: 'nao_atendido'
    },
    {
      nome: 'Carlos Souza',
      data_nascimento: '1992-08-23',
      cpf: '222.333.444-55',
      telefone: '11933334444',
      queixa: 'Dor abdominal',
      status: 'em_atendimento'
    },
    {
      nome: 'Ana Costa',
      data_nascimento: '2000-05-10',
      cpf: '333.444.555-66',
      telefone: '11955556666',
      queixa: 'Consulta de rotina',
      status: 'atendido'
    }
  ]);
};
