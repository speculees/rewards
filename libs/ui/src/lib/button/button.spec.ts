import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonComponent } from './button';
import { ButtonHarness } from '../../../testing/lib/button-harness';
import { Component } from '@angular/core';
import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';

@Component({
  template: `
    <button ruiButton
      [variant]="variant"
      [color]="color"
      [disabled]="disabled">
      Button
    </button>
  `,
  imports: [ButtonComponent],
  standalone: true,
})
class TestComponent {
  variant = 'contained';
  color = 'primary';
  disabled = false;
}

describe('Button', () => {
  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let loader: HarnessLoader;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    loader = TestbedHarnessEnvironment.loader(fixture);
    fixture.detectChanges();
  });

  it('should detect harness', async () => {
    const button = await loader.getHarness(ButtonHarness);
    expect(button).toBeTruthy();
  });

  describe('rui-color', () => {
    it('should set color class to primary', async () => {
      const button = await loader.getHarness(ButtonHarness);
      expect(await button.getColor()).toBe('primary');
    });

    it('should set color class to black', async () => {
      component.color = 'black';
      fixture.detectChanges();
      const button = await loader.getHarness(ButtonHarness);
      expect(await button.getColor()).toBe('black');

    });

    it('should set color class to white', async () => {
      component.color = 'white';
      fixture.detectChanges();
      const button = await loader.getHarness(ButtonHarness);
      expect(await button.getColor()).toBe('white');
    });
  });

  describe('rui-variant', () => {
    it('should set variant class to contained', async () => {
      const button = await loader.getHarness(ButtonHarness);
      expect(await button.getVariant()).toBe('contained');
    });

    it('should set variant class to outlined', async () => {
      component.variant = 'outlined';
      fixture.detectChanges();
      const button = await loader.getHarness(ButtonHarness);
      expect(await button.getVariant()).toBe('outlined');
    });

    it('should set variant class to text', async () => {
      component.variant = 'text';
      fixture.detectChanges();
      const button = await loader.getHarness(ButtonHarness);
      expect(await button.getVariant()).toBe('text');
    });
  });
});
