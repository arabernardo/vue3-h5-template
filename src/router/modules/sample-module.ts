import IconTablerLayoutDashboard from '~icons/tabler/layout-dashboard'
import IconTablerTimeLineEventText from '~icons/tabler/timeline-event-text'
// import ReceiptTax from '~icons/tabler/receipt-tax'

export default {
	name: 'sampleModuleName',
	path: '/sample-module',
	component: () => import('@/layout/PageLayout.vue'),
	meta: {
		title: 'Header Title',
		icon: IconTablerTimeLineEventText,
		isHeader: true
	},
	children: [
		{
			name: 'vxeTableDemo',
			path: '/vxe-table-demo',
			component: () => import('@/views/VXETable.vue'),
			meta: {
				title: 'VXE Table Demo',
				icon: IconTablerLayoutDashboard
			}
		}
	]
}
