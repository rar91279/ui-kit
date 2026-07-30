import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';

/**
 * @class SelectComponent
 * A custom multiselect component that progressively enhances a native <select multiple>.
 * Uses Popover API and CSS Anchor Positioning.
 * Now migrated to Lit for better state management and search support.
 */
@customElement('x-select')
export class SelectComponent extends LitElement {
  @state() private instanceId = Math.random().toString(36).slice(2, 9);
  @state() private searchQuery = '';
  @state() private selectedCount = 0;
  @state() private isDisabled = false;

  private nativeSelect: HTMLSelectElement | null = null;
  private observer: MutationObserver | null = null;

  // We use Light DOM to maintain progressive enhancement and ensure 
  // the native select remains accessible to forms and external scripts.
  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.initNativeSelect();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.observer?.disconnect();
  }

  private initNativeSelect() {
    this.nativeSelect = this.querySelector('select[multiple]');
    if (!this.nativeSelect) {
      // Fallback if not immediately available
      setTimeout(() => {
        this.nativeSelect = this.querySelector('select[multiple]');
        if (this.nativeSelect) this.setupComponent();
      }, 0);
    } else {
      this.setupComponent();
    }
  }

  private setupComponent() {
    if (!this.nativeSelect) return;

    this.updateStateFromNative();
    this.setupObserver();
    
    this.nativeSelect.addEventListener('change', () => this.updateStateFromNative());
    
    // Mark as enhanced
    this.setAttribute('data-select-enhanced', 'true');
  }

  private setupObserver() {
    if (!this.nativeSelect) return;
    this.observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'disabled') {
          this.isDisabled = this.nativeSelect?.disabled ?? false;
        }
      });
    });
    this.observer.observe(this.nativeSelect, { attributes: true });
  }

  private updateStateFromNative() {
    if (!this.nativeSelect) return;
    this.selectedCount = Array.from(this.nativeSelect.selectedOptions).length;
    this.isDisabled = this.nativeSelect.disabled;
    this.requestUpdate();
  }

  private handleSearch(e: Event) {
    this.searchQuery = (e.target as HTMLInputElement).value.toLowerCase();
  }

  private toggleOption(index: number) {
    if (!this.nativeSelect) return;
    const option = this.nativeSelect.options[index];
    option.selected = !option.selected;
    
    this.nativeSelect.dispatchEvent(new Event('change', { bubbles: true }));
    this.updateStateFromNative();
  }

  private getTriggerLabel() {
    if (!this.nativeSelect || this.selectedCount === 0) {
      return 'Select items...';
    }
    const selected = Array.from(this.nativeSelect.selectedOptions);
    if (selected.length === 1) {
      return selected[0].text;
    }
    return `${selected.length} items selected`;
  }

  render() {
    if (!this.nativeSelect) return html`<slot></slot>`;

    const popoverId = `select-popover-${this.instanceId}`;
    const anchorName = `--select-anchor-${this.instanceId}`;
    
    // Propagate semantic classes
    const semanticClasses = ['primary', 'info', 'success', 'warning', 'error', 'secondary', 'ghost']
      .filter(cls => this.nativeSelect?.classList.contains(cls) || this.classList.contains(cls))
      .join(' ');

    const filteredOptions = Array.from(this.nativeSelect.options).map((opt, i) => ({ opt, i }))
      .filter(({ opt }) => opt.text.toLowerCase().includes(this.searchQuery));

    return html`
      <div class="select-container">
        <button 
          class="select-trigger ${semanticClasses}"
          popovertarget="${popoverId}"
          type="button"
          ?disabled="${this.isDisabled}"
          style="anchor-name: ${anchorName}"
        >
          <span>${this.getTriggerLabel()}</span>
        </button>

        <div 
          id="${popoverId}" 
          popover="auto" 
          class="select-popover ${semanticClasses}"
          style="position-anchor: ${anchorName}"
        >
          <div class="select-search">
            <input 
              type="search" 
              placeholder="Search..." 
              @input="${this.handleSearch}"
              .value="${this.searchQuery}"
            >
          </div>
          
          <div class="select-options-list">
            ${filteredOptions.length > 0 ? filteredOptions.map(({ opt, i }) => {
              const checkboxId = `opt-${this.instanceId}-${i}`;
              return html`
                <label class="select-option" for="${checkboxId}">
                  <input 
                    type="checkbox" 
                    id="${checkboxId}"
                    .checked="${opt.selected}"
                    @change="${() => this.toggleOption(i)}"
                  >
                  ${opt.text}
                </label>
              `;
            }) : html`<div class="select-no-results">No results found</div>`}
          </div>
        </div>
      </div>
      <slot></slot>
    `;
  }
}
