export const configTpl = ({
  content,
  projectName,
}) => `module.exports = ({ stage }) => ({
  projectName: "${projectName}",
  ${content}
});`;
