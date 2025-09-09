import { TestBed } from '@angular/core/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { HarnessLoader } from '@angular/cdk/testing';
import { Component } from '@angular/core';
import { DividerComponent, Orientation } from './divider';
import { DividerHarness } from '../../../testing/lib/divider-harness';


@Component({
  template: `<rui-divider [orientation]="orientation"></rui-divider>`,
  standalone: true,
  imports: [DividerComponent],
})
class TestHostComponent {
  orientation: Orientation = 'horizontal';
}

describe('DividerComponent', () => {
  let loader: HarnessLoader;

  
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent, DividerComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(TestHostComponent);
    
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  it('should create the harness', async () => {
    const dividerHarness = await loader.getHarness(DividerHarness);
    expect(dividerHarness).toBeTruthy();
  });

  it('should default to a horizontal orientation', async () => {
    const dividerHarness = await loader.getHarness(DividerHarness);

    
    const orientation = await dividerHarness.getOrientation();
    expect(orientation).toBe('horizontal');
  });

  it('should apply vertical orientation when the input is set to "vertical"', async () => {
    
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.componentInstance.orientation = 'vertical';
    fixture.detectChanges(); 
    
    
    const verticalLoader = TestbedHarnessEnvironment.loader(fixture);
    const dividerHarness = await verticalLoader.getHarness(DividerHarness);

    const orientation = await dividerHarness.getOrientation();
    expect(orientation).toBe('vertical');
  });

  it('should have the correct accessibility role "separator"', async () => {
    const dividerHarness = await loader.getHarness(DividerHarness);
    
    
    const hasRole = await dividerHarness.hasSeparatorRole();
    expect(hasRole).toBe(true);
  });
});
