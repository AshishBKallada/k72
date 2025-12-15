const ProjectCard = ({ project }) => {
  return (
    <>
    <div className=" w-1/2 group transition-all relative rounded-none hover:rounded-4xl overflow-hidden h-full">
      <img
        className="h-full w-full object-cover"
        src={project.image}
        alt={project.name}
      />

      <div className="opacity-0 group-hover:opacity-100 absolute top-0 left-0 w-full h-full flex items-center justify-center bg-black/10 transition-all">
        <h2 className="text-[6xl] font-[font1] uppercase text-white border-4 border-white rounded-full pt-4 px-8">
          {project.description}
        </h2>
      </div>
    </div>
    <div className=" w-1/2 group transition-all relative rounded-none hover:rounded-4xl overflow-hidden h-full">
      <img
        className="h-full w-full object-cover"
        src={project.image}
        alt={project.name}
      />

      <div className="opacity-0 group-hover:opacity-100 absolute top-0 left-0 w-full h-full flex items-center justify-center bg-black/10 transition-all">
        <h2 className="text-[6xl] font-[font1] uppercase text-white border-4 border-white rounded-full pt-4 px-8">
          {project.description}
        </h2>
      </div>
    </div>
    </>
  );
};

export default ProjectCard;
