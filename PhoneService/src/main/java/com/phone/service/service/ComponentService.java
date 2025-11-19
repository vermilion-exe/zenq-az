package com.phone.service.service;

import com.phone.service.dto.request.*;

import java.util.List;

public interface ComponentService {

    List<RequestCpu> getAllCpus();
    List<RequestGpu> getAllGpus();
    List<RequestMemory> getAllRams();
    List<RequestMemory> getAllStorages();
    List<RequestDisplay> getAllDisplays();
    List<RequestBattery> getAllBatteries();
    List<RequestCamera> getAllCameraResolutions();

}
