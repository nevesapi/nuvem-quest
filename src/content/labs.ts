export type LabId = 'ec2' | 's3' | 'iam';

export interface LabMeta {
  readonly id: LabId;
  readonly title: string;
  readonly pageTitle: string;
  readonly desc: string;
}

export const LABS: readonly LabMeta[] = [
  {
    id: 'ec2',
    title: 'Lançar uma instância EC2',
    pageTitle: 'Lançar uma instância EC2',
    desc: 'Escolha AMI, família e tamanho, lance, e veja o custo correr até você parar.',
  },
  {
    id: 's3',
    title: 'Bucket do S3 e classes de armazenamento',
    pageTitle: 'Bucket do S3 e ciclo de vida',
    desc: 'Envie arquivos, escolha a classe e crie uma regra de ciclo de vida.',
  },
  {
    id: 'iam',
    title: 'Política do IAM com privilégio mínimo',
    pageTitle: 'Política do IAM com privilégio mínimo',
    desc: 'Monte permissões e teste se cada ação é permitida ou negada.',
  },
];
