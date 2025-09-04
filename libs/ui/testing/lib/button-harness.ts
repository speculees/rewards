import { ComponentHarness } from '@angular/cdk/testing';

export class ButtonHarness extends ComponentHarness {
  static hostSelector = '[ruiButton]';

  async getText(): Promise<string> {
    return (await this.host()).text();
  }

  async getVariant(): Promise<'outlined' | 'contained' | 'text' | null> {
    const host = await this.host();
    if (await host.hasClass('rui-variant--outlined')) return 'outlined';
    if (await host.hasClass('rui-variant--contained')) return 'contained';
    if (await host.hasClass('rui-variant--text')) return 'text';
    return null;
  }

  async getColor(): Promise<'primary' | 'black' | 'white' | null> {
    const host = await this.host();
    if (await host.hasClass('rui-color--primary')) return 'primary';
    if (await host.hasClass('rui-color--black')) return 'black';
    if (await host.hasClass('rui-color--white')) return 'white';
    return null;
  }
}
