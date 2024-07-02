import { App } from 'vue'
import {
	VXETable,
	config as VXETableConfig,
	Filter,
	Column,
	Edit,
	Icon,
	Table,
	Pager,
	Grid,
	Select,
	Form,
	Button,
	Input,
	Option,
	Tooltip,
	Modal,
	Toolbar,
	Export
} from 'vxe-table'

import VXETablePluginElement from 'vxe-table-plugin-element'
import VXETablePluginExportXLSX from 'vxe-table-plugin-export-xlsx'
import ExcelJS from 'exceljs'
import { ElDatePicker, ElInput } from 'element-plus'

const useVxeTable = (app: App): void => {
	const { t } = i18n.global

	VXETableConfig({
		select: {
			clearable: true
		},
		i18n: (key, args) => t(key, args),
		translate(key, args) {
			// Only translate keys starting with "table."
			if (key && key.indexOf('table.') > -1) {
				// const regex = /table\.\w+/g
				// return key.replace(regex, (match) => {
				// 	// Check if the match is in the translations object
				// 	return t(match, args) // Return the translation or the original match if not found
				// })

				return t(key, args)
			}
			return key
		},
		size: 'medium',
		pager: {
			// perfect: true,
			loading: true,
			pageSize: 10,
			pageSizes: [5, 10, 20, 30, 40, 50, 100],
			layouts: [
				'Sizes',
				'PrevJump',
				'PrevPage',
				'Number',
				'NextPage',
				'NextJump',
				'FullJump',
				'Total'
			]
		},
		grid: {
			formConfig: {
				className: 'el-form',
				vertical: true
			},
			columnConfig: {
				isHover: true,
				resizable: true,
				isCurrent: true
			},
			rowConfig: {
				isHover: true
			},
			toolbarConfig: {
				export: true,
				refresh: true
			},
			pagerConfig: {
				enabled: true
			},
			proxyConfig: {
				autoLoad: true,
				form: true,
				filter: true,
				props: {
					result: 'records',
					total: 'page.total'
				},
				message: true,
				beforeItem: null,
				beforeColumn: null,
				beforeQuery: null,
				afterQuery: null,
				beforeDelete: null,
				afterDelete: null,
				beforeSave: null,
				afterSave: null
			}
		},

		table: {
			// stripe: true,
			round: true,
			autoResize: true,
			rowClassName: 'el-table__row',
			cellClassName: 'el-table__cell',
			filterConfig: {
				remote: true
			},
			border: true,
			loading: false,
			showFooter: false,
			keepSource: true,
			height: '90%',
			rowConfig: {
				isHover: true
			},
			customConfig: {
				storage: true
			},
			tooltipConfig: {
				enterable: true
			},
			exportConfig: {
				modes: ['current', 'all'],
				types: ['csv', 'html', 'xml', 'txt']
			}
		},
		form: {
			preventSubmit: false,
			span: 3
		}
	})

	VXETable.renderer.add('$elInput', {
		renderItemContent(renderOpts, params) {
			const { data, field, item } = params
			const { attrs } = renderOpts

			return h(ElInput, {
				modelValue: data[field],
				'onUpdate:modelValue': (val: unknown) => (data[field] = val),
				placeholder:
					attrs?.placeholder ??
					i18n.global.t('table.InputPrefix', {
						field: t(item.title).toLowerCase()
					})
			})
		}
	})

	VXETable.renderer.add('$elDateRange', {
		renderItemContent(renderOpts, params) {
			const { data, field, item } = params
			const { attrs, props } = renderOpts

			return h(ElDatePicker, {
				modelValue: data[field],
				type: 'datetimerange',
				format: 'YYYY-MM-DD HH:mm:ss',
				dateFormat: 'YYYY-MM-DD HH:mm:ss',
				timeFormat: 'HH:mm:ss',
				endPlaceholder: t('Start Date'),
				'onUpdate:modelValue': (val: unknown) => (data[field] = val),
				placeholder:
					attrs?.placeholder ??
					t('table.InputPrefix', {
						field: t(item.title).toLowerCase()
					}),
				props,
				...attrs
			})
		}
	})

	VXETable.formats.add('$optionFormatter', {
		cellFormatMethod({ cellValue, column: { filters } }, options = null, labelKey = 'label') {
			return (
				(options || filters).find((item: { value: unknown }) => item.value === cellValue)?.[
					labelKey
				] || cellValue
			)
		}
	})

	app.use(Filter)
		.use(Column)
		.use(Edit)
		.use(Icon)
		.use(Table)
		.use(Pager)
		.use(Grid)
		.use(Select)
		.use(Form)
		.use(Button)
		.use(Input)
		.use(Option)
		.use(Tooltip)
		.use(Modal)
		.use(Toolbar)
		.use(Export)

	VXETable.use(VXETablePluginElement)
	VXETable.use(VXETablePluginExportXLSX, {
		ExcelJS
	})
}

export { useVxeTable, VXETable }
