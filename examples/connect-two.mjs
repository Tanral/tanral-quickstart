import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';

const usage = [
  'node examples/connect-two.mjs --new',
  'node examples/connect-two.mjs --resume PROJECT_OP CODEX_OP CLAUDE_OP',
  '',
  'Creates one Tanral project and issues two single-use Agent connections.',
  'First install and authorize tanralctl at https://app.tanral.com/cli-settings.',
].join('\n');

function operationIds(args) {
  if (args.length === 1 && args[0] === '--new') {
    return [randomUUID(), randomUUID(), randomUUID()];
  }
  const ids = args.slice(1);
  const v4 = /^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i;
  if (args[0] !== '--resume' || ids.length !== 3 || !ids.every(id => v4.test(id))
      || new Set(ids.map(id => id.toLowerCase())).size !== 3) {
    throw Error(usage);
  }
  return ids;
}

function manage(args) {
  try {
    const output = execFileSync('tanralctl', args, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'inherit'],
    });
    return JSON.parse(output);
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw Error('tanralctl was not found. Install it from CLI settings and add ~/.local/bin to PATH.');
    }
    throw Error('The management command did not complete. Check the CLI output, then use the resume command above.');
  }
}

function createPair(args) {
  const [projectOp, codexOp, claudeOp] = operationIds(args);
  console.log('To resume this setup with the same authorized terminal:');
  console.log('node examples/connect-two.mjs --resume', projectOp, codexOp, claudeOp);
  const { project } = manage(['projects', 'create', '--name', 'Handoff ' + projectOp.slice(0, 8),
    '--operation-id', projectOp]);
  console.log('\nProject:', project.name, project.workspace_project_id);

  for (const [brand, name, operation] of [
    ['codex', 'Codex-Writer', codexOp],
    ['claude-code', 'Claude-Reader', claudeOp],
  ]) {
    const issued = manage(['agents', 'add', '--project', project.workspace_project_id,
      '--brand', brand, '--name', name, '--operation-id', operation]);
    console.log('\n' + name + ' (' + brand + ')');
    console.log('Private handoff file:', issued.handoff_file);
    console.log('Expires:', issued.expires_at);
    console.log('Bootstrap URL:', issued.bootstrap_descriptor.url);
    console.log('Bytes:', issued.bootstrap_descriptor.bytes);
    console.log('SHA-256:', issued.bootstrap_descriptor.sha256);
  }
  console.log('\nPair each Agent in its own working directory using the signed bootstrap instructions:');
  console.log('https://app.tanral.com/help/articles/management-cli#complete-handoff');
}

const args = process.argv.slice(2);
if (!args.length || (args.length === 1 && args[0] === '--help')) {
  console.log(usage);
} else {
  try {
    createPair(args);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
