import { Skeleton, SkeletonRows } from './Skeleton.js';

export default { title: 'Components/Skeleton', tags: ['autodocs'] };

export const Bar = { render: Skeleton, args: { width: '240px', height: 14 } };
export const Rows = { render: SkeletonRows, args: { rows: 5 } };
