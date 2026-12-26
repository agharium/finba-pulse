import { Dashboard } from '@/features/dashboard/dashboard';
import { dashboardMock } from '@/features/dashboard/mock';

export default function PulseScreen() {
  return <Dashboard data={dashboardMock} />;
}
