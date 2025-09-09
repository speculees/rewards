import { ComponentHarness } from '@angular/cdk/testing';

export class DividerHarness extends ComponentHarness {
    static hostSelector = 'rui-divider';

    async getOrientation(): Promise<'horizontal' | 'vertical'> {
    const host = await this.host();
    const isVertical = await host.hasClass('rui-divider--vertical');
    return isVertical ? 'vertical' : 'horizontal';
  }

  async hasSeparatorRole(): Promise<boolean> {
    const host = await this.host();
    const role = await host.getAttribute('role');
    return role === 'separator';
  }
}