import { describe, expect, it } from 'bun:test';
import { metadata } from '../../app/plugins/page';

describe('the title of the tab of the plugins page', () => {
  it('names the product one time, because the site adds its name to a title that is not absolute', () => {
    expect(metadata.title).toEqual({ absolute: 'Plugins for Ask Marcel: teach him a new habit' });
  });
});
