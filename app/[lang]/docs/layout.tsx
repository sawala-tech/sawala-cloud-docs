import { publicSource } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';

export default async function Layout({
  params,
  children,
}: LayoutProps<'/[lang]/docs'>) {
  const { lang } = await params;
  return (
    <DocsLayout tree={publicSource.pageTree[lang]} {...baseOptions(lang)}>
      {children}
    </DocsLayout>
  );
}
