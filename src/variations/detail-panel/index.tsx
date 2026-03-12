import React, { useState, useCallback, useMemo } from 'react';
import {
  makeStyles,
  tokens,
  Text,
  Input,
  Link,
  Divider,
  MessageBar,
  MessageBarBody,
  MessageBarActions,
  Button,
  Badge,
  DataGrid,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridBody,
  DataGridRow,
  DataGridCell,
  TableColumnDefinition,
  createTableColumn,
} from '@fluentui/react-components';
import {
  Add20Regular,
  ArrowSync20Regular,
  CheckmarkCircle20Regular,
  DismissCircle20Regular,
  Delete20Regular,
  Search20Regular,
  Dismiss20Regular,
  Star20Regular,
  MoreHorizontal20Regular,
  Play20Regular,
  Clock20Regular,
  Info20Regular,
} from '@fluentui/react-icons';
import {
  AzureGlobalHeader,
  AzureBreadcrumb,
  AzureServiceIcon,
  CommandBar,
  SideNavigation,
} from '@azure-fluent-storybook/components';
import type { NavItem } from '@azure-fluent-storybook/components';

// ─── Types ──────────────────────────────────────────────────────
interface Workflow {
  name: string;
  type: string;
  status: string;
  createdDate: string;
  lastRunDate: string;
  lastRunStatus: 'Succeeded' | 'Failed' | 'Running';
  runCount: number;
}

// ─── Data ───────────────────────────────────────────────────────
const WORKFLOWS: Workflow[] = [
  { name: 'Add_a_member_to_a_tag', type: 'Stateful', status: 'Enabled', createdDate: '2025-01-15', lastRunDate: '2025-03-10 09:14 AM', lastRunStatus: 'Succeeded', runCount: 142 },
  { name: 'agentloopmcptest', type: 'Stateful', status: 'Enabled', createdDate: '2025-02-03', lastRunDate: '2025-03-11 02:30 PM', lastRunStatus: 'Running', runCount: 87 },
  { name: 'Create_a_channel', type: 'Stateful', status: 'Enabled', createdDate: '2025-01-22', lastRunDate: '2025-03-09 11:45 AM', lastRunStatus: 'Succeeded', runCount: 56 },
  { name: 'Create_a_tag_for_a_team', type: 'Stateful', status: 'Enabled', createdDate: '2025-02-10', lastRunDate: '2025-03-08 04:20 PM', lastRunStatus: 'Failed', runCount: 34 },
  { name: 'Myworkflow', type: 'Stateful', status: 'Enabled', createdDate: '2025-03-01', lastRunDate: '2025-03-11 08:00 AM', lastRunStatus: 'Succeeded', runCount: 12 },
  { name: 'Myworkflow1', type: 'Stateful', status: 'Enabled', createdDate: '2025-03-05', lastRunDate: '2025-03-10 06:55 PM', lastRunStatus: 'Succeeded', runCount: 5 },
];

// ─── DataGrid Columns ───────────────────────────────────────────
const columns: TableColumnDefinition<Workflow>[] = [
  createTableColumn<Workflow>({
    columnId: 'name',
    compare: (a, b) => a.name.localeCompare(b.name),
    renderHeaderCell: () => 'Workflow name',
    renderCell: (item) => (
      <Link style={{ color: tokens.colorBrandForeground1 }}>{item.name}</Link>
    ),
  }),
  createTableColumn<Workflow>({
    columnId: 'type',
    compare: (a, b) => a.type.localeCompare(b.type),
    renderHeaderCell: () => 'Workflow type',
    renderCell: (item) => item.type,
  }),
  createTableColumn<Workflow>({
    columnId: 'status',
    compare: (a, b) => a.status.localeCompare(b.status),
    renderHeaderCell: () => 'Status',
    renderCell: (item) => item.status,
  }),
];

// ─── Side Nav Items ─────────────────────────────────────────────
const NAV_ITEMS: NavItem[] = [
  { key: 'overview', label: 'Overview', icon: <AzureServiceIcon name="info" size={16} /> },
  { key: 'activity-log', label: 'Activity log', icon: <AzureServiceIcon name="clock" size={16} /> },
  { key: 'access-control', label: 'Access control (IAM)', icon: <AzureServiceIcon name="people" size={16} /> },
  { key: 'tags', label: 'Tags', icon: <AzureServiceIcon name="tag" size={16} /> },
  { key: 'diagnose', label: 'Diagnose and solve problems', icon: <AzureServiceIcon name="wrench" size={16} /> },
  { key: 'defender', label: 'Microsoft Defender for Cloud', icon: <AzureServiceIcon name="shield" size={16} /> },
  { key: 'events', label: 'Events (preview)', icon: <AzureServiceIcon name="clock" size={16} /> },
  { key: 'resource-visualizer', label: 'Resource visualizer', icon: <AzureServiceIcon name="eye" size={16} /> },
  {
    key: 'workflows-group',
    label: 'Workflows',
    children: [
      { key: 'workflows', label: 'Workflows', icon: <AzureServiceIcon name="grid" size={16} />, selected: true },
      { key: 'connections', label: 'Connections', icon: <AzureServiceIcon name="grid" size={16} /> },
      { key: 'parameters', label: 'Parameters', icon: <AzureServiceIcon name="settings" size={16} /> },
    ],
  },
  { key: 'agents', label: 'Agents', children: [] },
  { key: 'artifacts', label: 'Artifacts', children: [] },
  { key: 'deployment', label: 'Deployment', children: [] },
  { key: 'settings', label: 'Settings', children: [] },
  { key: 'app-service-plan', label: 'App Service plan', children: [] },
  { key: 'development-tools', label: 'Development Tools', children: [] },
  { key: 'api', label: 'API', children: [] },
  { key: 'monitoring', label: 'Monitoring', children: [] },
  { key: 'automation', label: 'Automation', children: [] },
  { key: 'support', label: 'Support + troubleshooting', children: [] },
];

// ─── Run History Mock ───────────────────────────────────────────
const RUN_HISTORY = [
  { id: 'run-001', status: 'Succeeded' as const, date: '2025-03-11 08:00 AM', duration: '2s' },
  { id: 'run-002', status: 'Succeeded' as const, date: '2025-03-10 09:14 AM', duration: '3s' },
  { id: 'run-003', status: 'Failed' as const, date: '2025-03-09 11:45 AM', duration: '1s' },
  { id: 'run-004', status: 'Succeeded' as const, date: '2025-03-08 04:20 PM', duration: '5s' },
  { id: 'run-005', status: 'Succeeded' as const, date: '2025-03-07 10:30 AM', duration: '2s' },
];

const runStatusColor: Record<string, 'success' | 'danger' | 'warning'> = {
  Succeeded: 'success',
  Failed: 'danger',
  Running: 'warning',
};

// ─── Styles ─────────────────────────────────────────────────────
const useStyles = makeStyles({
  page: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    backgroundColor: tokens.colorNeutralBackground1,
  },
  breadcrumbBar: {
    paddingLeft: '24px',
    paddingTop: '8px',
    paddingBottom: '0px',
  },
  headerRow: {
    display: 'flex',
    alignItems: 'center',
    paddingLeft: '24px',
    paddingRight: '16px',
    paddingTop: '4px',
    paddingBottom: '8px',
    gap: '12px',
  },
  headerIcon: {
    flexShrink: 0,
  },
  headerTitleBlock: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    minWidth: 0,
  },
  headerTitleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '2px',
    flexShrink: 0,
  },
  headerActionBtn: {
    minWidth: 'auto',
    padding: '4px',
  },
  body: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  messageBanner: {
    margin: '12px 16px 0 16px',
  },
  commandBarArea: {
    padding: '4px 16px 0 16px',
  },
  filterArea: {
    padding: '8px 16px',
  },
  filterInput: {
    width: '100%',
  },
  mainArea: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
  },
  gridArea: {
    flex: 1,
    overflowY: 'auto',
    padding: '0 16px',
  },
  // ── Detail Panel ──
  detailPanel: {
    width: '340px',
    flexShrink: 0,
    borderLeft: `1px solid ${tokens.colorNeutralStroke2}`,
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    backgroundColor: tokens.colorNeutralBackground2,
  },
  detailHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px',
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
  },
  detailHeaderTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    minWidth: 0,
    flex: 1,
  },
  detailSection: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  detailSectionTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  propRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '8px',
  },
  propLabel: {
    color: tokens.colorNeutralForeground3,
    flexShrink: 0,
  },
  propValue: {
    textAlign: 'right' as const,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap' as const,
  },
  runRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '6px 0',
    borderBottom: `1px solid ${tokens.colorNeutralStroke3}`,
  },
  runLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  detailActions: {
    display: 'flex',
    gap: '8px',
    padding: '0 16px 16px 16px',
  },
});

// ─── Component ──────────────────────────────────────────────────
const WorkflowsListPage: React.FC = () => {
  const styles = useStyles();
  const [filterText, setFilterText] = useState('');
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow | null>(null);

  const filteredWorkflows = useMemo(
    () =>
      WORKFLOWS.filter((w) =>
        w.name.toLowerCase().includes(filterText.toLowerCase()),
      ),
    [filterText],
  );

  const handleRowClick = useCallback((workflow: Workflow) => {
    setSelectedWorkflow((prev) => (prev?.name === workflow.name ? null : workflow));
  }, []);

  return (
    <div className={styles.page}>
      <AzureGlobalHeader />

      {/* Breadcrumb */}
      <div className={styles.breadcrumbBar}>
        <AzureBreadcrumb items={[]} />
      </div>

      {/* Page Header */}
      <div className={styles.headerRow}>
        <div className={styles.headerIcon}>
          <AzureServiceIcon name="logic-app" size={28} />
        </div>
        <div className={styles.headerTitleBlock}>
          <div className={styles.headerTitleRow}>
            <Text size={500} weight="semibold">
              bonica-mcp-test-app
            </Text>
            <Text size={500} weight="regular" style={{ color: tokens.colorNeutralForeground1 }}>
              |
            </Text>
            <Text size={500} weight="regular">
              Workflows
            </Text>
            <div className={styles.headerActions}>
              <Button
                appearance="subtle"
                size="small"
                icon={<Star20Regular />}
                className={styles.headerActionBtn}
              />
              <Button
                appearance="subtle"
                size="small"
                icon={<MoreHorizontal20Regular />}
                className={styles.headerActionBtn}
              />
              <Button
                appearance="subtle"
                size="small"
                icon={<Dismiss20Regular />}
                className={styles.headerActionBtn}
              />
            </div>
          </div>
          <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>
            Logic App (Standard)
          </Text>
        </div>
      </div>

      {/* Body: Side Nav + Content */}
      <div className={styles.body}>
        <SideNavigation
          items={NAV_ITEMS}
          width={220}
          searchEnabled
          searchPlaceholder="Search"
          footerText="Add or remove favorites by pressing Cmd+Shift+F"
        />

        {/* ── Main Content ── */}
        <div className={styles.content}>
          <div className={styles.messageBanner}>
            <MessageBar intent="warning" shape="square">
              <MessageBarBody>
                You are previewing the new Logic Apps experience.
              </MessageBarBody>
              <MessageBarActions>
                <Link>Go back to previous version</Link>
              </MessageBarActions>
            </MessageBar>
          </div>

          <div className={styles.commandBarArea}>
            <CommandBar
              items={[
                {
                  items: [
                    { key: 'create', label: 'Create', icon: <Add20Regular /> },
                    { key: 'refresh', label: 'Refresh', icon: <ArrowSync20Regular /> },
                  ],
                },
                {
                  items: [
                    { key: 'enable', label: 'Enable', icon: <CheckmarkCircle20Regular />, disabled: !selectedWorkflow },
                    { key: 'disable', label: 'Disable', icon: <DismissCircle20Regular />, disabled: !selectedWorkflow },
                    { key: 'delete', label: 'Delete', icon: <Delete20Regular />, disabled: !selectedWorkflow },
                  ],
                },
              ]}
            />
          </div>

          <div style={{ padding: '0 16px' }}>
            <Divider style={{ margin: '0' }} />
          </div>

          <div className={styles.filterArea}>
            <Input
              className={styles.filterInput}
              contentBefore={<Search20Regular />}
              placeholder="Filter by name..."
              value={filterText}
              onChange={(_, data) => setFilterText(data.value)}
            />
          </div>

          {/* Grid + Detail Panel Side-by-side */}
          <div className={styles.mainArea}>
            <div className={styles.gridArea}>
              <DataGrid
                items={filteredWorkflows}
                columns={columns}
                sortable
                getRowId={(item) => item.name}
                style={{ minWidth: '400px' }}
              >
                <DataGridHeader>
                  <DataGridRow>
                    {({ renderHeaderCell }) => (
                      <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
                    )}
                  </DataGridRow>
                </DataGridHeader>
                <DataGridBody<Workflow>>
                  {({ item, rowId }) => (
                    <DataGridRow<Workflow>
                      key={rowId}
                      onClick={() => handleRowClick(item)}
                      style={{
                        cursor: 'pointer',
                        backgroundColor:
                          selectedWorkflow?.name === item.name
                            ? tokens.colorNeutralBackground1Selected
                            : undefined,
                      }}
                    >
                      {({ renderCell }) => (
                        <DataGridCell>{renderCell(item)}</DataGridCell>
                      )}
                    </DataGridRow>
                  )}
                </DataGridBody>
              </DataGrid>
            </div>

            {/* ── Detail Panel ── */}
            {selectedWorkflow && (
              <div className={styles.detailPanel}>
                <div className={styles.detailHeader}>
                  <div className={styles.detailHeaderTitle}>
                    <AzureServiceIcon name="logic-app" size={20} />
                    <Text weight="semibold" size={400} truncate wrap={false}>
                      {selectedWorkflow.name}
                    </Text>
                  </div>
                  <Button
                    appearance="subtle"
                    size="small"
                    icon={<Dismiss20Regular />}
                    onClick={() => setSelectedWorkflow(null)}
                    aria-label="Close detail panel"
                  />
                </div>

                {/* Quick Actions */}
                <div className={styles.detailActions}>
                  <Button appearance="primary" size="small" icon={<Play20Regular />}>
                    Run trigger
                  </Button>
                  <Button appearance="outline" size="small" icon={<DismissCircle20Regular />}>
                    Disable
                  </Button>
                </div>

                <Divider />

                {/* Properties */}
                <div className={styles.detailSection}>
                  <div className={styles.detailSectionTitle}>
                    <Info20Regular style={{ fontSize: 16 }} />
                    <Text weight="semibold" size={300}>Properties</Text>
                  </div>
                  <div className={styles.propRow}>
                    <Text size={200} className={styles.propLabel}>Name</Text>
                    <Text size={200} className={styles.propValue}>{selectedWorkflow.name}</Text>
                  </div>
                  <div className={styles.propRow}>
                    <Text size={200} className={styles.propLabel}>Type</Text>
                    <Text size={200} className={styles.propValue}>{selectedWorkflow.type}</Text>
                  </div>
                  <div className={styles.propRow}>
                    <Text size={200} className={styles.propLabel}>Status</Text>
                    <Badge appearance="filled" color="success" size="small">
                      {selectedWorkflow.status}
                    </Badge>
                  </div>
                  <div className={styles.propRow}>
                    <Text size={200} className={styles.propLabel}>Created</Text>
                    <Text size={200} className={styles.propValue}>{selectedWorkflow.createdDate}</Text>
                  </div>
                  <div className={styles.propRow}>
                    <Text size={200} className={styles.propLabel}>Total runs</Text>
                    <Text size={200} className={styles.propValue}>{selectedWorkflow.runCount}</Text>
                  </div>
                  <div className={styles.propRow}>
                    <Text size={200} className={styles.propLabel}>Last run</Text>
                    <Badge appearance="filled" color={runStatusColor[selectedWorkflow.lastRunStatus]} size="small">
                      {selectedWorkflow.lastRunStatus}
                    </Badge>
                  </div>
                </div>

                <Divider />

                {/* Run History */}
                <div className={styles.detailSection}>
                  <div className={styles.detailSectionTitle}>
                    <Clock20Regular style={{ fontSize: 16 }} />
                    <Text weight="semibold" size={300}>Recent runs</Text>
                  </div>
                  {RUN_HISTORY.map((run) => (
                    <div key={run.id} className={styles.runRow}>
                      <div className={styles.runLeft}>
                        <Badge appearance="filled" color={runStatusColor[run.status]} size="small">
                          {run.status}
                        </Badge>
                        <Text size={200}>{run.date}</Text>
                      </div>
                      <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>
                        {run.duration}
                      </Text>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowsListPage;
