import { aiConfigured } from '@/lib/ai';
import { PageTitle } from '@/components/app/ui';
import { AssistantClient } from '@/components/app/assistant-client';
export const metadata = { title: 'AI Assistant' };
export default function Assistant() {
  return (<><PageTitle title="AI Assistant" sub="Read-only. Figures are computed by FlowForecast; the model explains them." /><AssistantClient ready={aiConfigured()} /></>);
}
