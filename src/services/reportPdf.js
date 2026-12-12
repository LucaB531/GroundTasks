import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
import { TASK_STATUSES } from '../constants/taskStatuses'
import { TASK_STEPS } from '../constants/taskSteps'
import { TASK_TYPES } from '../constants/taskTypes'
import { toTimeString } from '../utils/dateTime'
import { taskCode } from '../utils/taskCode'
import { formatStopwatch, stopwatchMs } from '../utils/taskStopwatch'

// The daily report as a PDF (A4 landscape, black on white, for printing):
// - header: the date and the totals (departures, arrivals, cancelled);
// - a departures table and an arrivals table, each task on a row with its
//   code, airport, stand, every step's time, its total time
//   (Assigned → Task complete), its status and its remarks;
// - a footer on each page with the time it was made and the page number.

const MARGIN = 12 // mm

const STATUS_LABEL = {
  [TASK_STATUSES.ACTIVE]: 'Active',
  [TASK_STATUSES.COMPLETED]: 'Completed',
  [TASK_STATUSES.CANCELLED]: 'Cancelled',
}

const TABLES = [
  { type: TASK_TYPES.DEPARTURE, title: 'Departures', airport: 'Destination' },
  { type: TASK_TYPES.ARRIVAL, title: 'Arrivals', airport: 'Origin' },
]

// File name of a date's report: GroundTasks_YYYY-MM-DD.pdf.
export function reportFileName(date) {
  return `GroundTasks_${date}.pdf`
}

// "Saturday 12 December 2026", from "2026-12-12".
function longDate(date) {
  return new Date(`${date}T00:00`).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function totalTime(task) {
  const ms = stopwatchMs(task, new Date())
  return ms === null ? '-' : formatStopwatch(ms)
}

function tableHead(table) {
  return [['ID', table.airport, 'Stand', ...TASK_STEPS[table.type].map((step) => step.label), 'Total', 'Status', 'Remarks']]
}

function tableRow(task) {
  return [
    taskCode(task),
    task.airport ?? '-',
    task.stand ?? '-',
    ...TASK_STEPS[task.type].map((step) => task[step.key] ?? '-'),
    totalTime(task),
    STATUS_LABEL[task.status],
    task.remarks ?? '',
  ]
}

// The PDF of a date's tasks ("YYYY-MM-DD"), as a Blob.
export function buildReportPdf(date, tasks) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
  const byType = (type) => tasks.filter((task) => task.type === type).sort((a, b) => (a.dayNumber ?? 0) - (b.dayNumber ?? 0))
  const cancelled = tasks.filter((task) => task.status === TASK_STATUSES.CANCELLED).length

  // Header.
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(18)
  doc.text('GroundTasks daily report', MARGIN, MARGIN + 6)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(12)
  doc.text(longDate(date), MARGIN, MARGIN + 13)
  doc.setFontSize(10)
  const totals = [
    `Departures: ${byType(TASK_TYPES.DEPARTURE).length}`,
    `Arrivals: ${byType(TASK_TYPES.ARRIVAL).length}`,
    `Cancelled: ${cancelled}`,
  ].join('     ')
  doc.text(totals, MARGIN, MARGIN + 20)

  // One table per task type.
  let y = MARGIN + 30
  for (const table of TABLES) {
    const rows = byType(table.type).map(tableRow)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(13)
    doc.text(table.title, MARGIN, y)
    if (!rows.length) {
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(10)
      doc.text(`No ${table.title.toLowerCase()}.`, MARGIN, y + 7)
      y += 17
      continue
    }
    const head = tableHead(table)
    const statusColumn = head[0].indexOf('Status')
    const remarksColumn = head[0].indexOf('Remarks')
    autoTable(doc, {
      head,
      body: rows,
      startY: y + 3,
      margin: { left: MARGIN, right: MARGIN, bottom: MARGIN + 6 },
      theme: 'grid',
      styles: { fontSize: 8, cellPadding: 1.5, textColor: 20, lineColor: 160, lineWidth: 0.1 },
      headStyles: { fillColor: 225, textColor: 20, fontStyle: 'bold' },
      // Remarks take the room left over and wrap.
      columnStyles: { [remarksColumn]: { cellWidth: 'auto', minCellWidth: 40 } },
      // A cancelled task's row in italics.
      didParseCell: (data) => {
        if (data.section === 'body' && data.row.raw[statusColumn] === STATUS_LABEL[TASK_STATUSES.CANCELLED]) {
          data.cell.styles.fontStyle = 'italic'
        }
      },
    })
    y = doc.lastAutoTable.finalY + 12
  }

  // Footer on every page.
  const made = `Generated ${new Date().toLocaleDateString('en-GB')} at ${toTimeString()}`
  const pages = doc.getNumberOfPages()
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  for (let page = 1; page <= pages; page++) {
    doc.setPage(page)
    doc.text(made, MARGIN, pageHeight - MARGIN / 2)
    doc.text(`Page ${page} of ${pages}`, pageWidth - MARGIN, pageHeight - MARGIN / 2, { align: 'right' })
  }

  return doc.output('blob')
}
