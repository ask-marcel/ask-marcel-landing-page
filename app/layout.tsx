import copy from '../data/copy/en.json';
import { createLayout } from '../src/lib/layout/create-layout';
import './globals.css';

const { metadata, Layout } = createLayout(copy, 'en', '/');

export { viewportConfig as viewport } from '../src/lib/seo/generate-metadata';
export { metadata };
export default Layout;
