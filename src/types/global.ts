export interface ICardProps {
  title?: string;
  icon?: React.ReactNode;
  total?: number;
  subtitle?: string;
}

export interface IRecentUser {
  id: number;
  userName: string;
  email: string;
  total: string;
}