import React, { useState, useCallback, useMemo } from 'react';
import {
  makeStyles,
  tokens,
  Text,
  Input,
  Link,
  Divider,
  mergeClasses,
  MessageBar,
  MessageBarBody,
  MessageBarActions,
  Button,
  Card,
  CardHeader,
  Badge,
  ToggleButton,
  DataGrid,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridBody,
  DataGridRow,
  DataGridCell,
  TableColumnDefinition,
  createTableColumn,
  DataGridProps,
} from '@fluentui/react-components';
import {
  Add20Regular,
  ArrowSync20Regular,
  CheckmarkCircle20Regular,
  DismissCircle20Regular,
  Delete20Regular,
  Search20Regular,
  Dismiss20Regular,
  ChevronRight20Regular,
  ChevronDown20Regular,
  Star20Regular,
  MoreHorizontal20Regular,
  List20Regular,
  Grid20Regular,
} from '@fluentui/react-icons';
import {
  AzureGlobalHeader,
  AzureBreadcrumb,
  AzureServiceIcon,
  CommandBar,
} from '@azure-fluent-storybook/components';

// ─── Types ──────────────────────────────────────────────────────
interface Workflow {
  name: string;
  type: string;
  status: string;
}

type ViewMode = 'list' | 'card';

// ─── Data ───────────────────────────────────────────────────────
const WORKFLOWS: Workflow[] = [
  { name: 'Add_a_member_to_a_tag', type: 'Stateful', status: 'Enabled' },
  { name: 'agentloopmcptest', type: 'Stateful', status: 'Enabled' },
  { name: 'Create_a_channel', type: 'Stateful', status: 'Enabled' },
  { name: 'Create_a_tag_for_a_team', type: 'Stateful', status: 'Enabled' },
  { name: 'Myworkflow', type: 'Stateful', status: 'Enabled' },
  { name: 'Myworkflow1', type: 'Stateful', status: 'Enabled' },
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
const QUICK_ACCESS_ITEMS = [
  { key: 'overview', label: 'Overview', icon: 'info' },
  { key: 'activity-log', label: 'Activity log', icon: 'clock' },
  { key: 'access-control', label: 'Access control (IAM)', icon: 'people' },
  { key: 'tags', label: 'Tags', icon: 'tag' },
  { key: 'diagnose', label: 'Diagnose and solve problems', icon: 'wrench' },
  { key: 'defender', label: 'Microsoft Defender for Cloud', icon: 'shield' },
  { key: 'events', label: 'Events (preview)', icon: 'clock' },
  { key: 'resource-visualizer', label: 'Resource visualizer', icon: 'eye' },
];

const WORKFLOW_GROUP_ITEMS = [
  { key: 'workflows', label: 'Workflows', icon: 'grid' },
  { key: 'connections', label: 'Connections', icon: 'grid' },
  { key: 'parameters', label: 'Parameters', icon: 'settings' },
];

const COLLAPSED_GROUPS = [
  'Agents',
  'Artifacts',
  'Deployment',
  'Settings',
  'App Service plan',
  'Development Tools',
  'API',
  'Monitoring',
  'Automation',
  'Support + troubleshooting',
];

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
  sideNav: {
    width: '220px',
    borderRight: `1px solid ${tokens.colorNeutralStroke2}`,
    overflowY: 'auto',
    overflowX: 'hidden',
    flexShrink: 0,
    display: 'flex',
    flexDirection: 'column',
  },
  sideNavSearch: {
    padding: '8px 12px',
  },
  sideNavSearchInput: {
    width: '100%',
  },
  navSection: {
    display: 'flex',
    flexDirection: 'column',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '6px 12px 6px 16px',
    cursor: 'pointer',
    fontSize: '13px',
    lineHeight: '20px',
    color: tokens.colorNeutralForeground1,
    backgroundColor: 'transparent',
    border: 'none',
    width: '100%',
    textAlign: 'left',
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  navItemSelected: {
    backgroundColor: tokens.colorNeutralBackground1Selected,
    fontWeight: tokens.fontWeightSemibold,
    borderLeft: `2px solid ${tokens.colorBrandForeground1}`,
    paddingLeft: '14px',
  },
  navGroupHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    padding: '6px 12px 6px 8px',
    cursor: 'pointer',
    fontSize: '13px',
    lineHeight: '20px',
    color: tokens.colorNeutralForeground1,
    backgroundColor: 'transparent',
    border: 'none',
    width: '100%',
    textAlign: 'left',
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  navGroupIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '20px',
    height: '20px',
    flexShrink: 0,
  },
  navItemIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '16px',
    height: '16px',
    flexShrink: 0,
  },
  navBottomText: {
    padding: '12px 16px',
    fontSize: '11px',
    color: tokens.colorNeutralForeground3,
    marginTop: 'auto',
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
  filterRow: {
    display: 'flex',
    alignItems: 'center',
    padding: '8px 16px',
    gap: '8px',
  },
  filterInput: {
    flex: 1,
  },
  viewToggle: {
    display: 'flex',
    gap: '2px',
  },
  gridArea: {
    flex: 1,
    overflowY: 'auto',
    padding: '0 16px',
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '12px',
    padding: '0 16px 16px 16px',
    flex: 1,
    overflowY: 'auto',
    alignContent: 'start',
  },
  workflowCard: {
    cursor: 'pointer',
    ':hover': {
      boxShadow: tokens.shadow4,
    },
  },
  cardBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '0 12px 12px 12px',
  },
  cardRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

// ─── Component ──────────────────────────────────────────────────
const WorkflowsListPage: React.FC = () => {
  const styles = useStyles();
  const [filterText, setFilterText] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedRows, setSelectedRows] = useState<DataGridProps['selectedItems']>(new Set());
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(
    new Set(['Workflows']),
  );

  const filteredWorkflows = useMemo(
    () =>
      WORKFLOWS.filter((w) =>
        w.name.toLowerCase().includes(filterText.toLowerCase()),
      ),
    [filterText],
  );

  const hasSelection = (selectedRows as Set<unknown>).size > 0;

  const toggleGroup = useCallback((group: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(group)) next.delete(group);
      else next.add(group);
      return next;
    });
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
        {/* ── Side Navigation ── */}
        <div className={styles.sideNav}>
          <div className={styles.sideNavSearch}>
            <Input
              className={styles.sideNavSearchInput}
              size="small"
              contentBefore={<Search20Regular style={{ fontSize: 14 }} />}
              placeholder="Search"
            />
          </div>

          <div className={styles.navSection}>
            {QUICK_ACCESS_ITEMS.map((item) => (
              <button key={item.key} className={styles.navItem}>
                <span className={styles.navItemIcon}>
                  <AzureServiceIcon name={item.icon} size={16} />
                </span>
                {item.label}
              </button>
            ))}
          </div>

          <div className={styles.navSection}>
            <button
              className={styles.navGroupHeader}
              onClick={() => toggleGroup('Workflows')}
            >
              <span className={styles.navGroupIcon}>
                {expandedGroups.has('Workflows') ? (
                  <ChevronDown20Regular style={{ fontSize: 16 }} />
                ) : (
                  <ChevronRight20Regular style={{ fontSize: 16 }} />
                )}
              </span>
              Workflows
            </button>
            {expandedGroups.has('Workflows') &&
              WORKFLOW_GROUP_ITEMS.map((item) => (
                <button
                  key={item.key}
                  className={mergeClasses(
                    styles.navItem,
                    item.key === 'workflows' && styles.navItemSelected,
                  )}
                  style={{ paddingLeft: item.key === 'workflows' ? '14px' : '32px' }}
                >
                  <span className={styles.navItemIcon}>
                    <AzureServiceIcon name={item.icon} size={16} />
                  </span>
                  {item.label}
                </button>
              ))}
          </div>

          {COLLAPSED_GROUPS.map((group) => (
            <div key={group} className={styles.navSection}>
              <button
                className={styles.navGroupHeader}
                onClick={() => toggleGroup(group)}
              >
                <span className={styles.navGroupIcon}>
                  {expandedGroups.has(group) ? (
                    <ChevronDown20Regular style={{ fontSize: 16 }} />
                  ) : (
                    <ChevronRight20Regular style={{ fontSize: 16 }} />
                  )}
                </span>
                {group}
              </button>
            </div>
          ))}

          <div className={styles.navBottomText}>
            Add or remove favorites by pressing Cmd+Shift+F
          </div>
        </div>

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
                    { key: 'enable', label: 'Enable', icon: <CheckmarkCircle20Regular />, disabled: !hasSelection },
                    { key: 'disable', label: 'Disable', icon: <DismissCircle20Regular />, disabled: !hasSelection },
                    { key: 'delete', label: 'Delete', icon: <Delete20Regular />, disabled: !hasSelection },
                  ],
                },
              ]}
            />
          </div>

          <div style={{ padding: '0 16px' }}>
            <Divider style={{ margin: '0' }} />
          </div>

          {/* Filter + View Toggle */}
          <div className={styles.filterRow}>
            <Input
              className={styles.filterInput}
              contentBefore={<Search20Regular />}
              placeholder="Filter by name..."
              value={filterText}
              onChange={(_, data) => setFilterText(data.value)}
            />
            <div className={styles.viewToggle}>
              <ToggleButton
                appearance="subtle"
                size="small"
                icon={<List20Regular />}
                checked={viewMode === 'list'}
                onClick={() => setViewMode('list')}
                aria-label="List view"
              />
              <ToggleButton
                appearance="subtle"
                size="small"
                icon={<Grid20Regular />}
                checked={viewMode === 'card'}
                onClick={() => setViewMode('card')}
                aria-label="Card view"
              />
            </div>
          </div>

          {/* List View */}
          {viewMode === 'list' && (
            <div className={styles.gridArea}>
              <DataGrid
                items={filteredWorkflows}
                columns={columns}
                sortable
                selectionMode="multiselect"
                selectedItems={selectedRows}
                onSelectionChange={(_e, data) => setSelectedRows(data.selectedItems)}
                getRowId={(item) => item.name}
                style={{ minWidth: '400px' }}
              >
                <DataGridHeader>
                  <DataGridRow
                    selectionCell={{ checkboxIndicator: { 'aria-label': 'Select all rows' } }}
                  >
                    {({ renderHeaderCell }) => (
                      <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
                    )}
                  </DataGridRow>
                </DataGridHeader>
                <DataGridBody<Workflow>>
                  {({ item, rowId }) => (
                    <DataGridRow<Workflow>
                      key={rowId}
                      selectionCell={{ checkboxIndicator: { 'aria-label': `Select ${item.name}` } }}
                    >
                      {({ renderCell }) => (
                        <DataGridCell>{renderCell(item)}</DataGridCell>
                      )}
                    </DataGridRow>
                  )}
                </DataGridBody>
              </DataGrid>
            </div>
          )}

          {/* Card View */}
          {viewMode === 'card' && (
            <div className={styles.cardGrid}>
              {filteredWorkflows.map((workflow) => (
                <Card
                  key={workflow.name}
                  className={styles.workflowCard}
                  appearance="outline"
                  size="medium"
                >
                  <CardHeader
                    image={<AzureServiceIcon name="logic-app" size={24} />}
                    header={
                      <Link style={{ color: tokens.colorBrandForeground1, fontWeight: tokens.fontWeightSemibold }}>
                        {workflow.name}
                      </Link>
                    }
                    description={
                      <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>
                        Logic App Workflow
                      </Text>
                    }
                  />
                  <div className={styles.cardBody}>
                    <div className={styles.cardRow}>
                      <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>
                        Type
                      </Text>
                      <Text size={200}>{workflow.type}</Text>
                    </div>
                    <div className={styles.cardRow}>
                      <Text size={200} style={{ color: tokens.colorNeutralForeground3 }}>
                        Status
                      </Text>
                      <Badge
                        appearance="filled"
                        color="success"
                        size="small"
                      >
                        {workflow.status}
                      </Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkflowsListPage;
