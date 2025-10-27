/* Docker Container:
Portable: easily sharable
Light Weight: there are light weighted as compared to the VM
build different apps parallel inside the same machine with different versions and dependencies of the same technology
*/

/* Docker Images: These are the executable files that consist the commands to build the containers  */

/* Docker image is a blueprint that help us to create the docker containers  */

/* Docker Hub: it is a collection of public images */

/*
 Docker Commands :
                 
                  -> docker pull <image name> (to download the image)
                  -> docker pull <image name>:version (to download the specific version of image)
                  -> docker images (to see all the images)
                  -> docker rmi <imageName/imageId> (remove the existing image)
NOTE: if image is being used by the container then we have to delete the container first 
                  -> docker ps (it shows the running containers)
                  -> docker ps -a <image name>  ( Lists all containers, including those that are stopped or exited, not just the running ones.)
                  -> docker ps -s (Displays the size of the running containers.)
Note:  docker ps -a -s (combine above two commands)
                  -> docker run -it ubuntu (it help us to access the ubuntu container terminal in our local machine and this container have its own separate environment)
                 -> docker run <image name> (it is used to create the containers using image)
                 -> docker start <containerId/containerName> (it is used to restart the any existing container)
                 -> docker stop <containerId/containerName> (it is used to stop the any existing container)
                 -> docker rm <containerName/containerId>
                 
*/


