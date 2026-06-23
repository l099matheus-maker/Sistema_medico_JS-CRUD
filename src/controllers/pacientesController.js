const db = require('../db/knex');

const STATUS_VALIDOS = ['nao_atendido', 'em_atendimento', 'atendido'];


exports.listar = async (req, res) => {
  try {
    const { status } = req.query;
    const consulta = db('pacientes').orderBy('criado_em', 'desc');

    if (status) {
      if (!STATUS_VALIDOS.includes(status)) {
        return res.status(400).json({ erro: `Status inválido. Use um dos: ${STATUS_VALIDOS.join(', ')}` });
      }
      consulta.where({ status });
    }

    const pacientes = await consulta;
    res.json(pacientes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao listar pacientes' });
  }
};


exports.obter = async (req, res) => {
  try {
    const paciente = await db('pacientes').where({ id: req.params.id }).first();
    if (!paciente) {
      return res.status(404).json({ erro: 'Paciente não encontrado' });
    }
    res.json(paciente);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao buscar paciente' });
  }
};


exports.inserir = async (req, res) => {
  try {
    const { nome, data_nascimento, cpf, telefone, queixa } = req.body;

    if (!nome || !data_nascimento || !cpf || !telefone) {
      return res.status(400).json({ erro: 'Nome, data de nascimento, CPF e telefone são obrigatórios' });
    }

    
    const [id] = await db('pacientes').insert({
      nome,
      data_nascimento,
      cpf,
      telefone,
      queixa,
      status: 'nao_atendido'
    });

    res.status(201).json({ mensagem: 'Paciente cadastrado com sucesso', id });
  } catch (err) {
    console.error(err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ erro: 'Já existe um paciente cadastrado com este CPF' });
    }
    res.status(500).json({ erro: 'Erro ao cadastrar paciente' });
  }
};


exports.atualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, data_nascimento, cpf, telefone, queixa } = req.body;

    const existe = await db('pacientes').where({ id }).first();
    if (!existe) {
      return res.status(404).json({ erro: 'Paciente não encontrado' });
    }

    await db('pacientes').where({ id }).update({ nome, data_nascimento, cpf, telefone, queixa });
    res.json({ mensagem: 'Paciente atualizado com sucesso' });
  } catch (err) {
    console.error(err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ erro: 'Já existe um paciente cadastrado com este CPF' });
    }
    res.status(500).json({ erro: 'Erro ao atualizar paciente' });
  }
};


exports.atualizarStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!STATUS_VALIDOS.includes(status)) {
      return res.status(400).json({ erro: `Status inválido. Use um dos: ${STATUS_VALIDOS.join(', ')}` });
    }

    const existe = await db('pacientes').where({ id }).first();
    if (!existe) {
      return res.status(404).json({ erro: 'Paciente não encontrado' });
    }

    await db('pacientes').where({ id }).update({ status });
    res.json({ mensagem: 'Status do paciente atualizado com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao atualizar status do paciente' });
  }
};


exports.excluir = async (req, res) => {
  try {
    const { id } = req.params;
    await db('pacientes').where({ id }).del();
    res.json({ mensagem: 'Paciente excluído com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao excluir paciente' });
  }
};
