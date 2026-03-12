import React, { useState, useCallback, useMemo } from 'react';
import {
  makeStyles,
  tokens,
  Text,
  Input,
  Checkbox,
  Link,
  Divider,
  mergeClasses,
  MessageBar,
  MessageBarBody,
  MessageBarActions,
  Button,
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
} from '@fluentui/react-icons';
import {
  AzureGlobalHeader,
  AzureBreadcrumb,
  AzureServiceIcon,
  CommandBar,
  SideNavigation,
} from '@azure-fluent-storybook/components';

// ─── Types ──────────────────────────────────────────────────────
interface Workflow {
  name: string;
  type: string;
  status: string;
}

// ─── Data ───────────────────────────────────────────────────────
const WORKFLOWS: Workflow[] = [
  { name: 'Add_a_member_to_a_tag', type: 'Stateful', status: 'Enabled' },
  { name: 'agentloopmcptest', type: 'Stateful', status: 'Enabled' },
  { name: 'Create_a_channel', type: 'Stateful', status: 'Enabled' },
  { name: 'Create_a_tag_for_a_team', type: 'Stateful', status: 'Enabled' },
  { name: 'Myworkflow', type: 'Stateful', status: 'Enabled' },
  { name: 'Myworkflow1', type: 'Stateful', status: 'Enabled' },
];

// ─── Side Nav Items ─────────────────────────────────────────────
import type { NavItem } from '@azure-fluent-storybook/components';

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
  gridArea: {
    flex: 1,
    overflowY: 'auto',
    padding: '0 16px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    textAlign: 'left',
    padding: '8px 12px',
    fontSize: '13px',
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground1,
    borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    cursor: 'pointer',
    userSelect: 'none',
    whiteSpace: 'nowrap',
    position: 'relative' as const,
  },
  thResizer: {
    position: 'absolute' as const,
    right: '0',
    top: '0',
    bottom: '0',
    width: '1px',
    backgroundColor: tokens.colorNeutralStroke2,
  },
  td: {
    padding: '8px 12px',
    fontSize: '13px',
    lineHeight: '20px',
    color: tokens.colorNeutralForeground1,
    borderBottom: `1px solid ${tokens.colorNeutralStroke3}`,
    whiteSpace: 'nowrap',
  },
  checkboxCell: {
    width: '32px',
    padding: '4px 8px',
  },
  workflowNameCol: {
    minWidth: '220px',
  },
  workflowTypeCol: {
    minWidth: '140px',
  },
  statusCol: {
    minWidth: '100px',
  },
  workflowLink: {
    color: tokens.colorBrandForeground1,
    textDecoration: 'none',
    cursor: 'pointer',
    fontSize: '13px',
    ':hover': {
      textDecoration: 'underline',
    },
  },
  tableRow: {
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
});

// ─── Component ──────────────────────────────────────────────────
const WorkflowsListPage: React.FC = () => {
  const styles = useStyles();
  const [filterText, setFilterText] = useState('');
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const filteredWorkflows = useMemo(
    () =>
      WORKFLOWS.filter((w) =>
        w.name.toLowerCase().includes(filterText.toLowerCase()),
      ),
    [filterText],
  );

  const hasSelection = selectedRows.size > 0;

  const toggleRow = useCallback(
    (name: string) => {
      setSelectedRows((prev) => {
        const next = new Set(prev);
        if (next.has(name)) next.delete(name);
        else next.add(name);
        return next;
      });
    },
    [],
  );

  const toggleSelectAll = useCallback(() => {
    if (selectAll) {
      setSelectedRows(new Set());
      setSelectAll(false);
    } else {
      setSelectedRows(new Set(filteredWorkflows.map((w) => w.name)));
      setSelectAll(true);
    }
  }, [selectAll, filteredWorkflows]);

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
        <SideNavigation
          items={NAV_ITEMS}
          width={220}
          searchEnabled
          searchPlaceholder="Search"
          footerText="Add or remove favorites by pressing Cmd+Shift+F"
        />

        {/* ── Main Content ── */}
        <div className={styles.content}>
          {/* Info Banner */}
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

          {/* Command Bar */}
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

          {/* Divider */}
          <div style={{ padding: '0 16px' }}>
            <Divider style={{ margin: '0' }} />
          </div>

          {/* Filter */}
          <div className={styles.filterArea}>
            <Input
              className={styles.filterInput}
              contentBefore={<Search20Regular />}
              placeholder="Filter by name..."
              value={filterText}
              onChange={(_, data) => setFilterText(data.value)}
            />
          </div>

          {/* Data Grid */}
          <div className={styles.gridArea}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th className={mergeClasses(styles.th, styles.checkboxCell)}>
                    <Checkbox
                      checked={selectAll}
                      onChange={toggleSelectAll}
                    />
                  </th>
                  <th className={mergeClasses(styles.th, styles.workflowNameCol)}>
                    Workflow name
                    <div className={styles.thResizer} />
                  </th>
                  <th className={mergeClasses(styles.th, styles.workflowTypeCol)}>
                    Workflow type
                    <div className={styles.thResizer} />
                  </th>
                  <th className={mergeClasses(styles.th, styles.statusCol)}>
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredWorkflows.map((workflow) => (
                  <tr key={workflow.name} className={styles.tableRow}>
                    <td className={mergeClasses(styles.td, styles.checkboxCell)}>
                      <Checkbox
                        checked={selectedRows.has(workflow.name)}
                        onChange={() => toggleRow(workflow.name)}
                      />
                    </td>
                    <td className={styles.td}>
                      <Link className={styles.workflowLink}>
                        {workflow.name}
                      </Link>
                    </td>
                    <td className={styles.td}>{workflow.type}</td>
                    <td className={styles.td}>{workflow.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowsListPage;
