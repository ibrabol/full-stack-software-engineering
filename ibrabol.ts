
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Ibra bol",
  location: "kakuma, kenya",
  goals: [
    "Learn TypeScript and JavaScript",
    "Become a full-stack software developer",
    "Build useful software projects"
  ],
  githubUrl: "https://github.com/Ibrabol"
};

function introduce(member: CohortMember): string {
  return `Hi, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
