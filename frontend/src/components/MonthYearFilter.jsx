const MonthYearFilter = ({
	selectedMonth,
	selectedYear,
	onMonthChange,
	onYearChange,
	monthOptions,
	yearOptions,
	className = 'flex flex-wrap items-center gap-4',
}) => (
	<div className={className}>
		<div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
			<label htmlFor="month-filter" className="text-xs font-bold uppercase tracking-wide">
				Month
			</label>
			<select
				id="month-filter"
				value={selectedMonth}
				onChange={onMonthChange}
				className="text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary">
				{(monthOptions ?? []).map((option) => (
					<option key={option.value} value={option.value}>
						{option.label}
					</option>
				))}
			</select>
		</div>
		<div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
			<label htmlFor="year-filter" className="text-xs font-bold uppercase tracking-wide">
				Year
			</label>
			<select
				id="year-filter"
				value={selectedYear}
				onChange={onYearChange}
				className="text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary">
				{(yearOptions ?? []).map((year) => (
					<option key={year} value={year}>
						{year}
					</option>
				))}
			</select>
		</div>
	</div>
);

export default MonthYearFilter;
