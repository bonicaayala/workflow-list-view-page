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
  ChevronRight20Regular,
  ChevronDown20Regular,
  Star20Regular,
  MoreHorizontal20Regular,
} from '@fluentui/react-icons';
import {
  AzureGlobalHeader,
  AzureBreadcrumb,
  AzureServiceIcon,
  PageHeader,
  SideNavigation,
  CommandBar,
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
    padding: '8px 16px 0 16px',
  },
  commandBarRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  cmdBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    padding: '4px 8px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    fontSize: '13px',
    lineHeight: '20px',
    color: tokens.colorBrandForeground1,
    borderRadius: tokens.borderRadiusMedium,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  cmdBtnDisabled: {
    color: tokens.colorNeutralForegroundDisabled,
    cursor: 'default',
    ':hover': {
      backgroundColor: 'transparent',
    },
  },
  cmdSeparator: {
    width: '1px',
    height: '20px',
    backgroundColor: tokens.colorNeutralStroke2,
    marginLeft: '4px',
    marginRight: '4px',
    flexShrink: 0,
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
        <AzureBreadcrumb items={[{ label: 'Home' }]} />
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
          {/* Search */}
          <div className={styles.sideNavSearch}>
            <Input
              className={styles.sideNavSearchInput}
              size="small"
              contentBefore={<Search20Regular style={{ fontSize: 14 }} />}
              placeholder="Search"
            />
          </div>

          {/* Quick access items (no group header) */}
          <div className={styles.navSection}>
            {QUICK_ACCESS_ITEMS.map((item) => (
              <button
                key={item.key}
                className={styles.navItem}
              >
                <span className={styles.navItemIcon}>
                  <AzureServiceIcon name={item.icon} size={16} />
                </span>
                {item.label}
              </button>
            ))}
          </div>

          {/* Workflows group (expanded) */}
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

          {/* Collapsed groups */}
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

          {/* Bottom hint */}
          <div className={styles.navBottomText}>
            Add or remove favorites by pressing Cmd+Shift+F
          </div>
        </div>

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
            <div className={styles.commandBarRow}>
              <button className={styles.cmdBtn}>
                <Add20Regular style={{ fontSize: 16 }} />
                Create
              </button>
              <button className={styles.cmdBtn}>
                <ArrowSync20Regular style={{ fontSize: 16 }} />
                Refresh
              </button>
              <div className={styles.cmdSeparator} />
              <button
                className={mergeClasses(styles.cmdBtn, !hasSelection && styles.cmdBtnDisabled)}
                disabled={!hasSelection}
              >
                <CheckmarkCircle20Regular style={{ fontSize: 16 }} />
                Enable
              </button>
              <button
                className={mergeClasses(styles.cmdBtn, !hasSelection && styles.cmdBtnDisabled)}
                disabled={!hasSelection}
              >
                <DismissCircle20Regular style={{ fontSize: 16 }} />
                Disable
              </button>
              <button
                className={mergeClasses(styles.cmdBtn, !hasSelection && styles.cmdBtnDisabled)}
                disabled={!hasSelection}
              >
                <Delete20Regular style={{ fontSize: 16 }} />
                Delete
              </button>
            </div>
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
