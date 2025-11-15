import '../projects/ui/src/lib/theme/tokens/variables.css';
import '../projects/ui/src/lib/theme/custom-syncfusion.css';

export const parameters = {
  actions: { argTypesRegex: '^on[A-Z].*' },
  controls: { expanded: true }
};

export const decorators = [
  (story) => {
    const wrapper = document.createElement('div');
    wrapper.style.padding = '32px';
    wrapper.style.background = 'var(--color-background-page, #ffffff)';
    wrapper.style.fontFamily = 'var(--font-family-base, system-ui)';
    wrapper.style.boxSizing = 'border-box';
    const inner = document.createElement('div');
    inner.style.width = '1024px';
    inner.style.margin = '0 auto';
    inner.style.padding = '24px';
    inner.style.background = 'var(--color-background-surface, #f9fafb)';
    inner.appendChild(story());
    wrapper.appendChild(inner);
    return wrapper;
  }
];
