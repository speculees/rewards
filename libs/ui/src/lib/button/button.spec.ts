import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonComponent } from './button';
import { ButtonHarness } from './button-harness';
import { Component } from '@angular/core';
import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';

@Component({
  template: `<button ruiButton variant="outlined" color="black" disabled>
    Button
  </button>`,
  imports: [ButtonComponent],
  standalone: true,
})
class TestComponent {}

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
    expect(component).toBeTruthy();
  });

  it('should read button text via harness', async () => {
    const button = await loader.getHarness(ButtonHarness);
    expect(await button.getText()).toBe('Button');
  });

  it('should get text, variant, and color', async () => {
    const button = await loader.getHarness(ButtonHarness);

    expect(await button.getText()).toBe('Button');
    expect(await button.getVariant()).toBe('outlined');
    expect(await button.getColor()).toBe('black');
  });
});
