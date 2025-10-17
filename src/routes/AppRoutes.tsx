import { Loading } from '@/components/common/Loader';
import loadable from '@/utils/loadable';

export const LoginPage = loadable(() => import('@/pages/auth/login'), {
  fallback: <Loading />,
});
export const GroupPage = loadable(() => import('@/pages/Groups'), {
  fallback: <Loading />,
});
export const QuestionPage = loadable(() => import('@/pages/Questions'),{
  fallback: <Loading />,
});
export const OptionPage = loadable(() => import('@/pages/Options'),{
  fallback: <Loading />,
});

export const MyRubricPage = loadable(() => import('@/pages/Myrubric'), {
  fallback: <Loading />,
});
export const ReportsPage = loadable(() => import('@/pages/Reports'), {
  fallback: <Loading />,
});
export const NotFoundPage = loadable(() => import('@/pages/NotFoundPage'), {
  fallback: <Loading />,
});

