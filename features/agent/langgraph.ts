import { Annotation, StateGraph, START, END } from "@langchain/langgraph";

const GraphState = Annotation.Root({
  topic: Annotation<string>(),
  outline: Annotation<string>(),
  logs: Annotation<string[]>({
    reducer: (prev, next) => prev.concat(next),
    default: () => [],
  }),
});

type State = typeof GraphState.State;

async function generateOutline(state: State): Promise<Partial<State>> {
  return {
    outline: `1. Intro to ${state.topic}\n2. Core Concepts\n3. Summary`,
    logs: ["Outline generated"],
  };
}

async function formatOutput(state: State): Promise<Partial<State>> {
  return {
    outline: `${state.topic.toUpperCase()}\n\n\n${state.outline}`,
    logs: ["Output formatted"],
  };
}

const workflow = new StateGraph(GraphState)
  .addNode("generateOutline", generateOutline)
  .addNode("formatOutput", formatOutput)
  .addEdge(START, "generateOutline")
  .addEdge("generateOutline", "formatOutput")
  .addEdge("formatOutput", END)
  .compile();

async function main() {
  const result = await workflow.invoke({ topic: "LangGraph" });
  console.log(result.outline);
  console.log(result.logs);
}

main();
