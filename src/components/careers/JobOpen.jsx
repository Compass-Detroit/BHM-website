function JobOpen() {
  return (
    <section
      id="job-openings"
      className="flex flex-col justify-center bg-yellow-50 p-8 py-24 sm:px-10 md:px-14 lg:px-16"
    >
      <h2 className="w-full text-center font-montserrat text-4xl font-bold text-bhm-neutral-900 lg:text-[2.75rem] lg:leading-tight">
        Job Openings
      </h2>

      <div className="mx-auto mb-12 max-w-4xl">
        <p className="mt-6 text-center text-lg leading-8 text-gray-600">
          Members can submit job openings to share with the community. Content
          coming soon.
        </p>
      </div>

      {/* Content placeholder - no items to display yet */}
    </section>
  )
}

export default JobOpen
