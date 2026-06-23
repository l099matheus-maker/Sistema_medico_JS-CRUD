
SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "-03:00";


--
-- Banco de dados: `clinica`
--
CREATE DATABASE IF NOT EXISTS `clinica` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `clinica`;

-- --------------------------------------------------------

--
-- Estrutura para tabela `pacientes`
--

CREATE TABLE IF NOT EXISTS `pacientes` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nome` varchar(120) NOT NULL,
  `data_nascimento` date NOT NULL,
  `cpf` varchar(14) NOT NULL,
  `telefone` varchar(15) NOT NULL,
  `queixa` text DEFAULT NULL,
  `status` enum('nao_atendido','em_atendimento','atendido') NOT NULL DEFAULT 'nao_atendido',
  `criado_em` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `cpf` (`cpf`)
) ENGINE=InnoDB AUTO_INCREMENT=1 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `pacientes`
--

INSERT INTO `pacientes` (`nome`, `data_nascimento`, `cpf`, `telefone`, `queixa`, `status`) VALUES
('Maria Oliveira', '1980-01-15', '111.222.333-44', '11911112222', 'Dor de cabeça e febre há 2 dias', 'nao_atendido'),
('Carlos Souza', '1992-08-23', '222.333.444-55', '11933334444', 'Dor abdominal', 'em_atendimento'),
('Ana Costa', '2000-05-10', '333.444.555-66', '11955556666', 'Consulta de rotina', 'atendido');

COMMIT;
