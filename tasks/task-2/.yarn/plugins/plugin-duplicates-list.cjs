module.exports = {
  name: `plugin-duplicates`,
  factory: (require) => {
    const { BaseCommand } = require(`@yarnpkg/cli`);
    const { structUtils, Configuration, Project } = require(`@yarnpkg/core`);

    class DuplicatesCommand extends BaseCommand {
      static paths = [[`duplicates`]];

      async execute() {
        const cwd = await Configuration.findProjectCwd(this.context.cwd);

        const configuration =
          this.configuration ||
          (await Configuration.find(cwd, this.context.plugins));

        const { project } = await Project.find(configuration, cwd);

        for (const workspace of project.workspaces) {
          const { dependencies } = workspace.manifest;

          for (const [name, descriptor] of dependencies) {
            console.log(`\n--- Обработка зависимости: ${name} ---`);
            console.log("Имя:", descriptor.name);
            console.log("Скоуп:", descriptor.scope || "нет");
            console.log("Диапазон:", descriptor.range);
            console.log(
              "Полный дескриптор:",
              structUtils.stringifyDescriptor(descriptor),
            );

            console.log(
              "Красивый вывод:",
              structUtils.prettyDescriptor(configuration, descriptor),
            );

            const locator = structUtils.convertDescriptorToLocator(descriptor);
            console.log("Локатор:", structUtils.stringifyLocator(locator));
          }
        }
      }
    }

    return {
      commands: [DuplicatesCommand],
    };
  },
};
