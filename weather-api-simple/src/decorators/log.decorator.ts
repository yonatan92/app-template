/**
 * LOG decorator that automatically logs function start and end with the specified format
 * Usage: @LOG on any method
 */
export function LOG(
  target: any,
  propertyName: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;
  const className = target.constructor.name;

  descriptor.value = async function (...args: any[]) {
    const path = `${className}/${propertyName}`;

    // Log start with arguments (filter out undefined values)
    const logArgs: any = {};
    if (args.length > 0) {
      // Try to map common parameter names based on function signature
      const argNames = getParameterNames(originalMethod);
      argNames.forEach((name, index) => {
        if (args[index] !== undefined) {
          logArgs[name] = args[index];
        }
      });
    }

    console.info(`${path} - start`, logArgs);

    try {
      // Call the original method
      const result = await originalMethod.apply(this, args);

      // Log end with result
      const logResult = result !== undefined ? { result } : {};
      console.info(`${path} - end`, logResult);

      return result;
    } catch (error) {
      console.error(`${path} - error`, error);
      throw error;
    }
  };

  return descriptor;
}

/**
 * Helper function to extract parameter names from function
 */
function getParameterNames(func: Function): string[] {
  const funcStr = func.toString();
  const match = funcStr.match(/\(([^)]*)\)/);
  if (!match || !match[1]) return [];

  return match[1]
    .split(",")
    .map((param) => param.trim().split(/[=\s]/)[0])
    .filter((name) => name && name !== "...");
}
