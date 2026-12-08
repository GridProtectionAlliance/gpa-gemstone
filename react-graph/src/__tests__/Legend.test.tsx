import * as React from 'react';
import { render } from '@testing-library/react';
import { Legend } from '../Legend';
import DataLegend from '../DataLegend';

const IGNORE_ATTRIBUTE = 'data-html2canvas-ignore';

const renderLegend = (enabled: boolean) => {
    const { container } = render(
        <Legend
            orientation="horizontal"
            height={50}
            width={400}
            LegendElements={[
                <DataLegend
                    key="series"
                    id="series"
                    enabled={enabled}
                    color="red"
                    legendSymbol="solid"
                    setEnabled={() => undefined}
                    hasNoData={false}
                    label="Series"
                />
            ]}
        />
    );
    // Legend container > one wrapper div per entry
    return container.firstElementChild!.firstElementChild!;
};

// html2canvas skips any element that has the attribute, whatever its value
test('enabled entries have no html2canvas ignore attribute', () => {
    expect(renderLegend(true).hasAttribute(IGNORE_ATTRIBUTE)).toBe(false);
});

test('disabled entries are ignored by html2canvas', () => {
    expect(renderLegend(false).getAttribute(IGNORE_ATTRIBUTE)).toBe('true');
});
