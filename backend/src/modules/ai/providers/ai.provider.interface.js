
class AIProvider {
  async generateText() {
    throw new Error("generateText() must be implemented");
  }

  async generateStructured() {
    throw new Error("generateStructured() must be implemented");
  }
}

export default AIProvider;
